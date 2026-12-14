import { playUrl, type Band, type GameRound } from "./model.ts";
import { binaryAnswer, robotCommands, STEP_LABELS } from "./rules.ts";
import { contestUrl } from "./contest.ts";

const cell = (i: number) => `hàng ${Math.floor(i / 5) + 1}, cột ${i % 5 + 1}`;
const range = (bounds: number[]) => "range(" + bounds.join(", ") + ")";

// Reconstruct what the board showed using the authored puzzle only. Drafts,
// submitted moves, and user-specific query parameters never enter a card.
function board(round: GameRound): [string, string] {
  switch (round.kind) {
    case "robot": {
      const start = `Lưới 5 × 5, Bíp ở ${cell(round.start)}, nhìn ${["lên", "sang phải", "xuống", "sang trái"][round.facing]}.`;
      const cards = round.cards.map(step => STEP_LABELS[step]).join(" → ");
      if (round.mode === "predict") return [start + "\n" + cards, "Bíp dừng ở " + cell(round.answer[0]) + "."];
      const task = round.mode === "order" ? "Các thẻ có sẵn" : "Thay lệnh thứ " + round.broken;
      const sequence = robotCommands(round, round.answer).map(step => STEP_LABELS[step]);
      return [start + " Cờ ở " + cell(round.goal) + ".\n" + task + ": " + cards, sequence.join(" → ")];
    }
    case "search": {
      const scope = round.method === "binary" ? `Tìm nhị phân trong đoạn [${round.low}, ${round.high}]` : "Dò tuần tự từ trái qua phải";
      const seen = round.checked.length ? " Đã xét các chỉ số " + round.checked.join(", ") + "." : "";
      return [`${scope} của dãy [${round.values.join(", ")}], đánh số từ 0. Cần tìm ${round.target}.${seen}`,
        `Xét ô ${round.answer} có giá trị ${round.values[round.answer]}.`];
    }
    case "screen":
      return ["Mẫu cần in:\n" + round.target.join("\n"), round.answer.map(i => "print(" + JSON.stringify(round.cards[i]) + ")").join("\n")];
    case "debug":
      return [`Tổng cần đạt là ${round.expected}. Chọn ${round.choices.map(range).join(" hoặc ")}.`, range(round.choices[round.answer])];
    case "bits": {
      const bits = binaryAnswer(round.left, round.right);
      const n = round.left.length;
      return [`${round.left} + ${round.right} trên ${n} bit.`,
        `Kết quả lưu ${bits.slice(0,n).join("")}. Số nhớ ra từng cột từ trái sang phải là ${bits.slice(n).join("")}.`];
    }
    case "width":
      return [`Giá trị ${round.value}. Các lựa chọn: ${round.choices.join(", ")} bit.`, round.answer + " bit."];
  }
}

export function gameCard(round: GameRound, band: Band) {
  const [context, solution] = board(round);
  return {
    source: "game" as const, slug: "bip-" + round.id, title: round.title,
    topic:({robot:"Điều khiển robot",search:"Tìm kiếm",screen:"Xuất dữ liệu",debug:"Vòng lặp",bits:"Thao tác bit",width:"Thao tác bit"})[round.kind],
    question: round.prompt + "\n" + context, answer: solution + "\n" + round.explanation,
    href: playUrl({band, mode:"luyen", id:round.id}),
  };
}

export function contestCard(id: string, index: number, name: string,
  level: {title:string;prompt:string;hint:string;explain:string}) {
  // These puzzles depend on an interactive board. Review the reasoning, with
  // a direct link back to the exact board for trying the moves again.
  return {
    source: "game" as const, slug: "dau-truong-" + id + "-" + (index + 1),
    title: name + " · " + level.title, topic:name,
    question: level.prompt + "\nEm sẽ dựa vào quy tắc nào để giải màn này?",
    answer: level.hint + "\n" + level.explain,
    href: contestUrl(id,index),
  };
}
