import { createSearchTrace } from "../activity.ts";
import type { GameRound } from "./model.ts";
import { gradeAnswer, loopTotal, solution } from "./rules.ts";

function rotate<T>(items: T[], turn: number) {
  const offset = turn % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

function rotateCell(cell: number, turns: number) {
  for (let i = 0; i < turns; i++) cell = (cell % 5) * 5 + 4 - Math.floor(cell / 5);
  return cell;
}

function reviewRobot(round: Extract<GameRound, { kind: "robot" }>, turn: number): GameRound {
  const turns = turn % 4;
  const start = rotateCell(round.start, turns);
  const facing = (round.facing + turns) % 4;
  const goal = rotateCell(round.goal, turns);
  if (round.mode === "order") {
    const offset = turn % round.cards.length;
    return { ...round, start, facing, goal, cards: rotate(round.cards, offset),
      answer: round.answer.map((index) => (index - offset + round.cards.length) % round.cards.length),
      prompt: `Xếp đúng ${round.answer.length} thẻ để đưa Bíp tới cờ.`,
      hint: "Thẻ quay chỉ đổi hướng. Thẻ tiến mới đưa Bíp sang ô khác.",
      explanation: "Chuỗi lệnh đưa Bíp tới đúng ô cắm cờ." };
  }
  if (round.mode === "predict") return { ...round, start, facing, goal, answer: [goal],
    prompt: `Chọn ô Bíp sẽ dừng sau ${round.cards.length} lệnh.`,
    hint: "Dò từng lệnh từ ô xuất phát, kể cả khi Bíp chỉ đổi hướng.",
    explanation: `Bíp dừng ở hàng ${Math.floor(goal / 5) + 1}, cột ${goal % 5 + 1}.` };
  return { ...round, start, facing, goal, prompt: "Thay lệnh được đánh dấu để đưa Bíp tới cờ.",
    hint: "Theo hướng Bíp đang nhìn ngay trước lệnh được đánh dấu.",
    explanation: "Đổi đúng lệnh đã đưa Bíp tới cờ." };
}

function reviewSearch(round: Extract<GameRound, { kind: "search" }>, turn: number): GameRound {
  // Relabel the dataset in order so every comparison and inspected position stays valid.
  const sorted = [...new Set([...round.values, round.target])].sort((a, b) => a - b);
  const labels = new Map(sorted.map((value, index) => [value, 2 + turn % 97 + index * (3 + turn % 5)]));
  const values = round.values.map((value) => labels.get(value)!);
  const target = labels.get(round.target)!;
  const { frames } = createSearchTrace(values, target, round.method);
  const probes = frames.flatMap((frame, index) => frame.search.phase === "inspect" ? [index] : []);
  const result = frames[probes[round.inspected] + 1]?.explanation ?? `Đầu dò xét ô ${round.answer}.`;
  return { ...round, values, target, result,
    prompt: round.proposed === undefined ? `Chọn ô cần xét tiếp để tìm số ${target}.`
      : `Bíp đề xuất ô ${round.proposed}. Chọn đúng ô cần xét để tìm số ${target}.`,
    hint: round.method === "binary" ? "Xét ô giữa khoảng đang sáng, làm tròn xuống nếu cần." : "Xét ô chưa kiểm tra đầu tiên từ trái sang.",
    explanation: result };
}

function reviewLoop(round: Extract<GameRound, { kind: "debug" }>, turn: number): GameRound {
  const bounds = [...round.current, ...round.choices.flat()];
  const right = round.choices[round.answer];
  const shift = ([start, stop]: [number, number], by: number): [number, number] => [start + by, stop + by];
  const shifts = [];
  for (let by = -Math.min(...bounds); by <= 30 - Math.max(...bounds); by++) {
    const expected = loopTotal(shift(right, by));
    if (loopTotal(shift(round.current, by)) !== expected &&
      round.choices.filter((range) => loopTotal(shift(range, by)) === expected).length === 1) shifts.push(by);
  }
  const by = shifts[turn % shifts.length] ?? 0;
  const choices = rotate(round.choices.map((range) => shift(range, by)), turn);
  const [start, stop] = shift(right, by);
  const expected = loopTotal([start, stop]);
  return { ...round, choices, current: shift(round.current, by), expected,
    answer: choices.findIndex((range) => loopTotal(range) === expected),
    prompt: stop > start ? `Sửa range để cộng các số từ ${start} đến ${stop - 1}.` : `Sửa range để máy in ra ${expected}.`,
    hint: "Vòng lặp dừng ngay trước cận phải của range.",
    explanation: `Vòng lặp in ${expected}.` };
}

function reviewBits(round: Extract<GameRound, { kind: "bits" }>, turn: number): GameRound {
  const original = [parseInt(round.left, 2), parseInt(round.right, 2)];
  const size = Math.max(2, round.left.length);
  const max = 2 ** size - 1;
  const overflow = original[0] + original[1] > 2 ** round.left.length - 1;
  const needsCarry = Boolean(original[0] & original[1]);
  const firstTotal = overflow ? max + 1 : needsCarry ? 2 : 1;
  const totals = (overflow ? 2 * max : max) - firstTotal + 1;
  for (let i = 0; i < totals; i++) {
    const total = firstTotal + (turn + i) % totals;
    const min = Math.max(0, total - max);
    const count = Math.min(max, total) - min + 1;
    for (let j = 0; j < count; j++) {
      const a = min + (turn + j) % count;
      const b = total - a;
      if (Boolean(a & b) !== needsCarry || (original.includes(a) && original.includes(b))) continue;
      const left = a.toString(2).padStart(size, "0");
      const right = b.toString(2).padStart(size, "0");
      const expected = total.toString(2).padStart(size, "0");
      return { ...round, left, right, expected,
        prompt: `Cộng ${left} với ${right}. Đặt bit kết quả và số nhớ ra.`,
        hint: "Cộng từ phải sang trái. Chuyển số nhớ ra sang cột kế bên.",
        explanation: overflow ? `Bộ đếm giữ ${expected.slice(-size)}, số nhớ ngoài cùng là 1.` : `Bộ đếm ghi ${expected}.` };
    }
  }
  return round;
}

function makeVariant(round: GameRound, turn: number, varyOutput: boolean): GameRound {
  switch (round.kind) {
    case "robot": return reviewRobot(round, turn);
    case "search": return reviewSearch(round, turn);
    case "debug": return reviewLoop(round, turn);
    case "bits": return reviewBits(round, turn);
    case "screen": {
      const prefix = varyOutput ? turn + " · " : "";
      const offset = turn % round.cards.length;
      const cards = rotate(round.cards, offset).map((line) => prefix + line);
      return { ...round, cards, target: round.target.map((line) => prefix + line),
        answer: round.answer.map((index) => (index - offset + round.cards.length) % round.cards.length),
        prompt: varyOutput ? "Xếp các thẻ để in đúng từng dòng trong màn hình mẫu." : round.prompt };
    }
    case "width": {
      const pivot = Math.min(7, Math.max(2, round.answer));
      const answer = Math.min(7, Math.max(2, pivot + turn % 3 - 1));
      const min = 2 ** (answer - 1);
      const value = min + turn % min;
      return { ...round, value, answer, choices: rotate([answer - 1, answer, answer + 1], turn),
        prompt: `Chọn số bit nhỏ nhất để lưu số ${value}.`,
        hint: "Bộ đếm n bit lưu được các số từ 0 đến 2 mũ n trừ 1.",
        explanation: `${value} cần ${answer} bit để viết dưới dạng nhị phân.` };
    }
  }
}

function dataOf(round: GameRound) {
  switch (round.kind) {
    case "robot": return JSON.stringify([round.kind, round.start, round.facing, round.goal, round.cards, round.broken]);
    case "search": return JSON.stringify([round.kind, round.values, round.target, round.checked, round.low, round.high, round.proposed]);
    case "debug": return JSON.stringify([round.kind, round.current, round.choices, round.expected]);
    case "bits": return JSON.stringify([round.kind, round.left, round.right]);
    case "screen": return JSON.stringify([round.kind, round.target, round.cards]);
    case "width": return JSON.stringify([round.kind, round.value, round.choices]);
  }
}

export function nextReviewVariant(rounds: GameRound[], turn: number, missedId: string, previous?: GameRound) {
  const missed = rounds.find(({ id }) => id === missedId);
  const last = previous ?? missed;
  const previousData = last && dataOf(last);
  const missedData = missed && dataOf(missed);
  const index = rounds.findIndex(({ id }) => id === last?.id);
  for (const template of rotate(rounds, index + 1)) {
    for (let shift = 0; shift < 4; shift++) {
      const example = makeVariant(template, turn + shift, shift > 0 || rounds.length === 1 || template.id === missedId);
      const data = dataOf(example);
      if (data !== previousData && data !== missedData && gradeAnswer(example, solution(example))) return example;
    }
  }
}
