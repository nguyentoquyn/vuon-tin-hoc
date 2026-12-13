import { matchesScreen, runCards } from "../monitor.ts";
import type { GameRound } from "./model.ts";

export const ROBOT_STEPS = ["forward", "left", "right"] as const;
export const STEP_LABELS = { forward: "Tiến 1 ô", left: "Quay trái", right: "Quay phải" } as const;
type RobotStep = (typeof ROBOT_STEPS)[number];
type RobotRound = Extract<GameRound, { kind: "robot" }>;

export function robotTrace(start: number, facing: number, commands: readonly RobotStep[]) {
  let cell = start;
  let direction = facing;
  let heading = facing;
  const path = [{ cell, direction, heading }];
  for (const [index, command] of commands.entries()) {
    if (command === "forward") {
      const x = cell % 5 + [0, 1, 0, -1][direction];
      const y = Math.floor(cell / 5) + [-1, 0, 1, 0][direction];
      if (x < 0 || x >= 5 || y < 0 || y >= 5) return { cell, direction, path, blockedAt: index + 1 };
      cell = y * 5 + x;
    } else {
      const turn = command === "left" ? -1 : 1;
      heading += turn;
      direction = (direction + turn + 4) % 4;
    }
    path.push({ cell, direction, heading });
  }
  return { cell, direction, path, blockedAt: null };
}

export function robotCommands(round: RobotRound, answer: number[]) {
  if (round.mode === "order") return answer.map((index) => round.cards[index]);
  if (round.mode === "predict") return round.cards;
  return round.cards.map((step, index) => index + 1 === round.broken ? ROBOT_STEPS[answer[0]] : step);
}

export function binaryAnswer(left: string, right: string) {
  const columns = binaryTrace(left, right).reverse();
  return [...columns.map(({ bit }) => bit), ...columns.map(({ carryOut }) => carryOut)];
}

export function binaryTrace(left: string, right: string, answer?: readonly number[]) {
  let carryIn = 0;
  const columns = [];
  for (let index = left.length - 1; index >= 0; index--) {
    const a = Number(left[index]);
    const b = Number(right[index]);
    const sum = a + b + carryIn;
    const bit = sum % 2;
    const carryOut = Math.floor(sum / 2);
    const written = answer?.[index] ?? bit;
    const carried = answer?.[left.length + index] ?? carryOut;
    columns.push({ index, a, b, carryIn, sum, bit, carryOut, written, carried });
    carryIn = carried;
  }
  return columns;
}

export function isBitFault({ written, bit, carried, carryOut }: ReturnType<typeof binaryTrace>[number]) {
  return written !== bit || carried !== carryOut;
}

export function loopTotal([start, stop]: readonly [number, number]) {
  const count = Math.max(0, stop - start);
  return count * (2 * start + count - 1) / 2;
}

export function loopTrace([start, stop]: readonly [number, number]) {
  return Array.from({ length: Math.max(0, stop - start) }, (_, index) => {
    const value = start + index;
    return { value, total: loopTotal([start, value + 1]) };
  });
}

export function placeCard(order: number[], card: number, slot: number) {
  if (!Number.isInteger(slot) || slot < 0 || slot > order.length) return order;
  const from = order.indexOf(card);
  const at = from >= 0 && from < slot ? slot - 1 : slot;
  if (from === at) return order;
  const next = order.filter((entry) => entry !== card);
  next.splice(at, 0, card);
  return next;
}

type PlaybackFault = { frame: number; message: string };

function canFinishPath(cell: number, facing: number, goal: number, cards: RobotStep[], slots: number): boolean {
  if (slots === 0) return cell === goal;

  // Equal commands are interchangeable, even when they use different card indices.
  for (const [index, command] of cards.entries()) {
    if (cards.indexOf(command) !== index) continue;
    const next = robotTrace(cell, facing, [command]);
    if (!next.blockedAt && canFinishPath(next.cell, next.direction, goal, cards.filter((_, i) => i !== index), slots - 1)) return true;
  }
  return false;
}

function robotFault(round: RobotRound, answer: number[], trace: ReturnType<typeof robotTrace>, frames: number): PlaybackFault | undefined {
  const goal = round.mode === "predict" ? answer[0] : round.goal;
  if (!trace.blockedAt && trace.cell === goal) return;

  if (round.mode === "predict") return {
    frame: frames,
    message: trace.blockedAt ? "Bíp chạm mép lưới ở bước " + frames + "."
      : `Bíp dừng ở hàng ${Math.floor(trace.cell / 5) + 1}, cột ${trace.cell % 5 + 1}.`,
  };

  if (round.mode === "repair") {
    const frame = Math.min(round.broken ?? frames, frames);
    return {
      frame,
      message: trace.blockedAt === frame ? `Lệnh ở bước ${frame} đưa Bíp ra khỏi lưới.`
        : `Lệnh thay ở bước ${frame} làm Bíp đi lệch đích.`,
    };
  }

  const available = round.cards.map((command, index) => ({ command, index }));
  for (let frame = 1; frame <= frames; frame++) {
    if (trace.blockedAt === frame) return { frame, message: `Lệnh ${frame} đưa Bíp ra khỏi lưới.` };
    const prefix = answer.slice(0, frame);
    const remaining = available.filter(({ index }) => !prefix.includes(index)).map(({ command }) => command);
    const { cell, direction } = trace.path[frame];
    if (!canFinishPath(cell, direction, goal, remaining, answer.length - frame)) {
      return { frame, message: `Sau lệnh ${frame}, các thẻ còn lại không thể đưa Bíp tới cờ.` };
    }
  }
}

function loopFault(round: Extract<GameRound, { kind: "debug" }>, range: [number, number], steps: ReturnType<typeof loopTrace>): PlaybackFault | undefined {
  if (loopTotal(range) === round.expected) return;
  const validRanges = round.choices.filter((choice) => loopTotal(choice) === round.expected);
  const closest = validRanges.filter(([start]) => start === range[0]).sort((a, b) => b[1] - a[1])[0] ?? validRanges[0];
  if (!closest) return { frame: Math.max(1, steps.length), message: `Tổng cần in là ${round.expected}.` };

  const expected = loopTrace(closest);
  const mismatch = steps.findIndex((step, index) => step.value !== expected[index]?.value);
  const index = mismatch < 0 ? steps.length : mismatch;
  const actualStep = steps[index];
  const expectedStep = expected[index];
  return {
    frame: index + 1,
    message: !actualStep ? `Vòng lặp dừng sớm, còn thiếu số ${expectedStep.value}.`
      : !expectedStep ? `Vòng lặp cộng dư số ${actualStep.value}.`
      : `Lượt ${index + 1} lấy số ${actualStep.value}. Số cần xét là ${expectedStep.value}.`,
  };
}

export function roundPlayback(round: GameRound, answer: number[], review = false) {
  switch (round.kind) {
    case "robot": {
      const commands = robotCommands(round, answer);
      const trace = robotTrace(round.start, round.facing, commands);
      const frames = trace.blockedAt ?? commands.length;
      return { kind: "robot" as const, frames, commands, trace, fault: review ? robotFault(round, answer, trace, frames) : undefined };
    }
    case "search": {
      const fault = review && answer[0] !== round.answer
        ? {
          frame: 1,
          message: round.method === "linear" ? `Ô ${round.answer} là ô chưa xét đầu tiên.`
            : round.low === round.high ? `Khoảng còn lại chỉ có ô ${round.answer}.`
              : `Ô giữa khoảng ${round.low}–${round.high} là ô ${round.answer}.`,
        } : undefined;
      return { kind: "search" as const, frames: 2, fault };
    }
    case "screen": {
      const lines = runCards(round.cards, answer);
      const mismatch = review ? lines.findIndex((line, index) => line !== round.target[index]) : -1;
      const fault = mismatch === -1 ? undefined : { frame: mismatch + 1, message: `Dòng ${mismatch + 1} in ra khác mẫu.` };
      return { kind: "screen" as const, frames: lines.length, lines, fault };
    }
    case "debug": {
      const range = round.choices[answer[0]];
      const steps = loopTrace(range);
      return { kind: "debug" as const, frames: Math.max(1, steps.length), range, steps, fault: review ? loopFault(round, range, steps) : undefined };
    }
    case "bits": {
      const columns = binaryTrace(round.left, round.right, answer);
      const index = review ? columns.findIndex(isBitFault) : -1;
      const column = columns[index];
      const fault = column ? {
        frame: index + 1,
        message: `Cột ${index + 1} từ phải cần ghi ${column.bit} và nhớ ${column.carryOut}.`,
      } : undefined;
      return { kind: "bits" as const, frames: columns.length, columns, fault };
    }
    case "width": {
      const width = answer[0];
      const capacity = 2 ** width - 1;
      const fault = review && width !== round.answer ? {
        frame: 1,
        message: capacity < round.value ? `${width} bit chứa tối đa ${capacity}. Cần chứa ${round.value}.`
          : `${round.answer} bit đã đủ chỗ. Đề hỏi số bit ít nhất.`,
      } : undefined;
      return { kind: "width" as const, frames: 1, fault };
    }
  }
}

export type RoundPlayback = ReturnType<typeof roundPlayback>;

export function solution(round: GameRound): number[] {
  switch (round.kind) {
    case "bits": return binaryAnswer(round.left, round.right);
    case "robot":
    case "screen": return round.answer;
    default: return [round.answer];
  }
}

function uniqueIndices(answer: number[], size: number) {
  return new Set(answer).size === answer.length && answer.every((entry) => entry >= 0 && entry < size);
}

export function validAnswer(round: GameRound, answer: number[]) {
  if (answer.some((entry) => !Number.isInteger(entry))) return false;
  switch (round.kind) {
    case "robot":
      if (round.mode === "order") return answer.length === round.answer.length && uniqueIndices(answer, round.cards.length);
      return answer.length === 1 && uniqueIndices(answer, round.mode === "predict" ? 25 : ROBOT_STEPS.length);
    case "screen": return answer.length === round.target.length && uniqueIndices(answer, round.cards.length);
    case "search": return answer.length === 1 && uniqueIndices(answer, round.values.length);
    case "debug": return answer.length === 1 && uniqueIndices(answer, round.choices.length);
    case "width": return answer.length === 1 && round.choices.includes(answer[0]);
    case "bits": return answer.length === round.left.length * 2 && answer.every((entry) => entry === 0 || entry === 1);
  }
}

export function gradeAnswer(round: GameRound, answer: number[]) {
  if (!validAnswer(round, answer)) return false;
  switch (round.kind) {
    case "robot": {
      const trace = robotTrace(round.start, round.facing, robotCommands(round, answer));
      const target = round.mode === "predict" ? answer[0] : round.goal;
      return trace.blockedAt === null && trace.cell === target;
    }
    case "screen": return matchesScreen(runCards(round.cards, answer), round.target);
    case "debug": return loopTotal(round.choices[answer[0]]) === round.expected;
    default: return solution(round).every((entry, index) => answer[index] === entry);
  }
}

export function feedbackFor(round: GameRound, answer: number[]) {
  switch (round.kind) {
    case "robot": {
      const trace = robotTrace(round.start, round.facing, robotCommands(round, answer));
      if (trace.blockedAt) return `Bíp chạm mép lưới ở lệnh ${trace.blockedAt}.`;
      return `Bíp dừng ở hàng ${Math.floor(trace.cell / 5) + 1}, cột ${trace.cell % 5 + 1}.`;
    }
    case "search": return `Bíp xét ô ${round.answer}, giá trị ${round.values[round.answer]}. ${round.result}`;
    case "screen": {
      const output = runCards(round.cards, answer);
      const mismatch = output.findIndex((line, index) => line !== round.target[index]);
      return mismatch === -1 ? "Màn hình đã khớp mẫu." : `Dòng ${mismatch + 1} khác mẫu.`;
    }
    case "debug": return `Chương trình in ${loopTotal(round.choices[answer[0]])}. Kết quả cần đạt là ${round.expected}.`;
    case "bits": {
      const columns = round.left.length;
      const first = binaryTrace(round.left, round.right, answer).find(isBitFault);
      if (!first) return `Bộ đếm lưu ${answer.slice(0, columns).join("")}. Số nhớ ngoài cùng là ${answer[columns]}.`;
      return `Ở cột ${columns - first.index} từ phải, ${first.a} + ${first.b} + ${first.carryIn} = ${first.sum}. Hãy ghi ${first.bit} và nhớ ${first.carryOut}.`;
    }
    case "width": return `Bộ đếm ${answer[0]} bit lưu được tối đa ${2 ** answer[0] - 1}.`;
  }
}
