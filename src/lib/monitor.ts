export const puzzles = [
  {
    prompt: "In chú mèo đang vui bằng hai dòng, tai ở phía trên.",
    target: ["/\\_/\\", "( o.o )"],
    cards: ["( o.o )", "( -.- )", "/\\_/\\"],
  },
  {
    prompt: "Đèn giao thông đang đếm ngược. In hai con số rồi cho xe đi.",
    target: ["2", "1", "ĐI!"],
    cards: ["1", "ĐI!", "3", "2"],
  },
  {
    prompt: "Vẽ chiếc cốc theo mẫu. Giữ nguyên dấu cách ở đáy cốc.",
    target: [" _____", "|     |]", " \\___/"],
    cards: [" \\___/", "|     |]", " _____", "|     |"],
  },
];
export function runCards(cards: string[], order: number[]) {
  return order.map((index) => cards[index]);
}
export function matchesScreen(actual: string[], target: string[]) {
  return (
    actual.length === target.length &&
    actual.every((line, index) => line === target[index])
  );
}
export function elapsedLabel(seconds: number) {
  return (
    Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0") +
    ":" +
    (seconds % 60).toString().padStart(2, "0")
  );
}
