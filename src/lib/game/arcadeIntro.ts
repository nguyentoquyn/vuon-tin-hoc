import type { GameRound } from "./model.ts";

export type CoachTarget = { control: "card" | "cell" | "choice" | "bit"; index: number };
type CoachStep = CoachTarget & { prompt: string; answer: number[] };
export type ArcadeIntro = { round: GameRound; steps: CoachStep[] };

export function nextCoachStep(intro: ArcadeIntro, answer: number[]) {
  const index = intro.steps.findIndex((step) => step.answer.length === answer.length && step.answer.every((value, i) => value === answer[i]));
  return intro.steps[index + 1];
}

export function arcadeIntro(round: GameRound): ArcadeIntro {
  const demo = { ...round, id: "lam-thu-cung-bip", hint: "" };
  switch (demo.kind) {
    case "robot":
      if (demo.mode === "order") return {
        round: { ...demo, title: "Đưa Bíp tới cờ", start: 12, facing: 1, goal: 7, cards: ["forward", "left"], answer: [1, 0], explanation: "Bíp quay tại chỗ rồi tiến một ô theo hướng mới." },
        steps: [
          { control: "card", index: 1, answer: [1], prompt: "Chạm Quay trái hoặc kéo thẻ vào khe đầu." },
          { control: "card", index: 0, answer: [1, 0], prompt: "Thêm Tiến 1 ô. Nhìn đường nét đứt tới cờ." },
        ],
      };
      if (demo.mode === "predict") return {
        round: { ...demo, title: "Bíp sẽ dừng ở đâu?", start: 12, facing: 1, goal: 7, cards: ["left", "forward"], answer: [7], explanation: "Bíp quay lên trên rồi tiến vào ô bạn chọn." },
        steps: [{ control: "cell", index: 7, answer: [7], prompt: "Bíp sẽ quay lên rồi tiến một ô. Chạm ô ngay phía trên Bíp." }],
      };
      return {
        round: { ...demo, title: "Sửa lệnh quay", start: 12, facing: 1, goal: 7, broken: 1, cards: ["right", "forward"], answer: [1], explanation: "Thay một lệnh quay đã đưa Bíp tới đúng cờ." },
        steps: [{ control: "choice", index: 1, answer: [1], prompt: "Cờ ở phía trên. Chạm Quay trái để thay lệnh tô màu." }],
      };
    case "search": {
      const repair = demo.proposed !== undefined;
      const binary = demo.method === "binary";
      const next = binary ? 2 : 1;
      return {
        round: { ...demo, title: repair ? "Sửa vị trí đầu dò" : "Chọn ô đầu dò", values: [2, 4, 6, 8, 10], target: 8, checked: binary ? [] : [0],
          low: 0, high: 4, inspected: binary ? 0 : 1, proposed: repair ? 4 : undefined, answer: next, explanation: "Đầu dò đã xét đúng ô kế tiếp.", result: binary ? "Sau đó giữ nửa bên phải." : "Sau đó đầu dò sẽ tiến sang ô kế bên." },
        steps: [{ control: "cell", index: next, answer: [next], prompt: binary ? "Chạm ô chính giữa khoảng đang xét, ô 2." : "Ô 0 đã được xét. Chạm ô kế bên, ô 1." }],
      };
    }
    case "debug": return {
      round: { ...demo, title: "Sửa cho máy in ra 6", current: [1, 3], choices: [[1, 3], [1, 4], [2, 4]], expected: 6, answer: 1,
        explanation: "Máy đã cộng 1, 2 và 3 để in ra 6." },
      steps: [{ control: "choice", index: 1, answer: [1], prompt: "Chạm range(1, 4) để máy cộng cả số 3." }],
    };
    case "screen": return {
      round: { ...demo, title: "In hai dòng", target: ["Chào", "Bíp!"], cards: ["Bíp!", "Chào"], answer: [1, 0], explanation: "Máy in một dòng cho mỗi thẻ, từ trên xuống." },
      steps: [
        { control: "card", index: 1, answer: [1], prompt: "Chạm thẻ in Chào hoặc kéo vào khe đầu." },
        { control: "card", index: 0, answer: [1, 0], prompt: "Thêm thẻ in Bíp! vào dòng tiếp theo." },
      ],
    };
    case "bits": return {
      round: { ...demo, title: "Chuyển số nhớ", left: "01", right: "01", expected: "10", explanation: "Cột phải ghi 0 và chuyển 1 sang cột trái." },
      steps: [
        { control: "bit", index: 3, answer: [0, 0, 0, 1], prompt: "Cột phải có 1 + 1. Bật Nhớ ra để chuyển 1 sang trái." },
        { control: "bit", index: 0, answer: [1, 0, 0, 1], prompt: "Số nhớ đã sang trái. Bật ô Kết quả ở cột trái." },
      ],
    };
    case "width": return {
      round: { ...demo, title: "Lắp bộ đếm đủ chỗ", choices: [1, 2, 3], value: 3, answer: 2, explanation: "Hai bit đếm được từ 0 đến 3." },
      steps: [{ control: "choice", index: 1, answer: [2], prompt: "Chạm 2 bit để lắp vừa số 3, tức 11 trong nhị phân." }],
    };
  }
}
