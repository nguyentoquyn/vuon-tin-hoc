import { createSearchTrace, createSequenceTrace, SEARCH_DATASETS } from "./activity.ts";
import type { SearchFrame, SearchMethod, TraceFrame } from "./activity.ts";

export type OrderRound = {
  title: string;
  prompt: string;
  code: readonly string[];
  initialOrder: readonly number[];
  hint: string;
  explanation: string;
};

export type ChoiceQuestion = {
  title: string;
  prompt: string;
  code: readonly string[];
  frame?: TraceFrame;
  line?: number;
  choices: readonly string[];
  answer: string;
  explanation: string;
};

const sequence = createSequenceTrace();

type PredictionPrompt = {
  title: string;
  method: SearchMethod;
  target: number;
  examined: number;
};

const predictionPrompts: readonly PredictionPrompt[] = [
  { title: "Dò từng ô", method: "linear", target: 25, examined: 2 },
  { title: "Giữ lại nửa phải", method: "binary", target: 25, examined: 1 },
  { title: "Giữ lại nửa trái", method: "binary", target: 12, examined: 1 },
  { title: "Ô cuối trong khoảng", method: "binary", target: 20, examined: 2 },
];

export type PredictionRound = {
  title: string;
  before: SearchFrame;
  probe: SearchFrame;
  after: SearchFrame;
  answer: number;
};

function makePredictionRound({ title, method, target, examined }: PredictionPrompt): PredictionRound {
  const { frames } = createSearchTrace(SEARCH_DATASETS.sorted, target, method);
  const probes = frames.flatMap((frame, index) => frame.search.phase === "inspect" ? [index] : []);
  const index = probes[examined];
  const probe = frames[index];
  const before = frames[index - 1];
  let after = frames.slice(index + 1).find(({ search }) =>
    search.phase === "narrow" || search.phase === "inspect"
    || search.phase === "found" || search.phase === "not-found"
  );
  if (after?.search.phase === "narrow" && after.search.low > after.search.high) after = frames.at(-1);
  if (!before || !probe || probe.search.current === null || !after) {
    throw new Error("Không tìm thấy bước dự đoán trong trace: " + title);
  }
  return { title, before, probe, after, answer: probe.search.current };
}

export const PREDICTION_ROUNDS = predictionPrompts.map(makePredictionRound);

export type PredictionRun =
  | { stage: "ready" }
  | { stage: "playing"; index: number; score: number }
  | { stage: "feedback"; index: number; score: number; selected: number }
  | { stage: "finished"; score: number };

export type PredictionAction =
  | { type: "start" }
  | { type: "select"; round: number; index: number }
  | { type: "advance"; round: number }
  | { type: "replay" };

export const initialPredictionRun: PredictionRun = { stage: "ready" };

export function updatePredictionRun(state: PredictionRun, action: PredictionAction): PredictionRun {
  switch (action.type) {
    case "start":
      return state.stage === "ready" ? { stage: "playing", index: 0, score: 0 } : state;
    case "select": {
      if (state.stage !== "playing" || action.round !== state.index) return state;
      const round = PREDICTION_ROUNDS[state.index];
      if (!Number.isInteger(action.index) || action.index < 0 || action.index >= round.before.search.values.length) {
        return state;
      }
      return {
        stage: "feedback",
        index: state.index,
        score: state.score + Number(action.index === round.answer),
        selected: action.index,
      };
    }
    case "advance":
      if (state.stage !== "feedback" || action.round !== state.index) return state;
      return state.index + 1 === PREDICTION_ROUNDS.length
        ? { stage: "finished", score: state.score }
        : { stage: "playing", index: state.index + 1, score: state.score };
    case "replay":
      return state.stage === "finished" ? initialPredictionRun : state;
  }
}

export const ORDER_ROUNDS: readonly OrderRound[] = [
  {
    title: "Tính điểm thưởng",
    prompt: "Gán 2 điểm ban đầu, cộng thêm 3 điểm, nhân đôi rồi in kết quả.",
    code: sequence.code,
    initialOrder: [2, 0, 3, 1],
    hint: "Hãy gán điểm trước. Sau đó thực hiện phép cộng, phép nhân và lệnh in.",
    explanation: "Chương trình tính (2 + 3) × 2 và in ra 10.",
  },
  {
    title: "Tính tiền giao hàng",
    prompt: "Một món giá 15. Tính tiền hai món, cộng 5 phí giao hàng rồi in tổng tiền.",
    code: ["gia = 15", "tong_tien = gia * 2", "tong_tien += 5", "print(tong_tien)"],
    initialOrder: [3, 1, 0, 2],
    hint: "Tạo biến gia trước khi tính tong_tien. Cộng phí giao hàng vào tong_tien trước khi in.",
    explanation: "Hai món giá 30. Cộng 5 phí giao hàng, chương trình in ra 35.",
  },
  {
    title: "Tạo lời chào",
    prompt: "Lưu tên An, ghép với từ “Chào”, thêm dấu chấm than rồi in “Chào An!”.",
    code: ['ten = "An"', 'loi_chao = "Chào " + ten', 'loi_chao += "!"', "print(loi_chao)"],
    initialOrder: [1, 3, 2, 0],
    hint: "Khởi tạo ten, ghép lời chào, thêm dấu chấm than rồi mới in.",
    explanation: "Python ghép “Chào ” với “An”, thêm “!” và in ra “Chào An!”.",
  },
];

export function moveInstruction(order: readonly number[], from: number, to: number): readonly number[] {
  if (from === to || from < 0 || from >= order.length || to < 0 || to >= order.length) return order;

  const next = [...order];
  const [moved] = next.splice(from, 1);
  next.splice(to, 0, moved);
  return next;
}

export function isCorrectOrder(order: readonly number[], round: OrderRound): boolean {
  return order.length === round.code.length && order.every((line, position) => line === position);
}

export const DEBUG_ROUNDS: readonly ChoiceQuestion[] = [
  {
    title: "Điểm vừa đủ",
    prompt: "Điểm từ 5 trở lên cần in “Đạt”. Với diem = 5, chương trình đang in “Thử lại”. Thay dòng 2 bằng lệnh nào?",
    code: ["diem = 5", "if diem > 5:", '    print("Đạt")', "else:", '    print("Thử lại")'],
    line: 2,
    choices: ["if diem == 5:", "if diem >= 5:", "if diem < 5:"],
    answer: "if diem >= 5:",
    explanation: "Điều kiện >= 5 nhận cả 5 và các điểm lớn hơn 5. Với diem = 5, nhánh if in ra “Đạt”.",
  },
  {
    title: "Thiếu một lượt lặp",
    prompt: "Chương trình cần cộng các số từ 1 đến 4. Thay dòng 2 để tổng in ra là 10.",
    code: ["tong = 0", "for so in range(1, 4):", "    tong += so", "print(tong)"],
    line: 2,
    choices: ["for so in range(0, 4):", "for so in range(2, 5):", "for so in range(1, 5):"],
    answer: "for so in range(1, 5):",
    explanation: "range(1, 5) bắt đầu ở 1 và dừng trước 5. Vòng lặp cộng 1 + 2 + 3 + 4 = 10.",
  },
  {
    title: "Bỏ sót phần tử cuối",
    prompt: "Chương trình cần tìm chỉ số của 13 nhưng đang in -1. Thay dòng 3 để vòng lặp duyệt đủ danh sách.",
    code: [
      "ds = [4, 9, 13]",
      "vi_tri = -1",
      "for i in range(len(ds) - 1):",
      "    if ds[i] == 13:",
      "        vi_tri = i",
      "        break",
      "print(vi_tri)",
    ],
    line: 3,
    choices: ["for i in range(len(ds)):", "for i in range(0, 2):", "for i in range(0, len(ds) - 2):"],
    answer: "for i in range(len(ds)):",
    explanation: "Với 3 phần tử, range(len(ds)) duyệt các chỉ số 0, 1 và 2. Số 13 nằm ở chỉ số 2.",
  },
];

