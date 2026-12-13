import { useState } from "react";
import { defaults, simulate, type Mode, type Config } from "../../lib/lab";
import type { Setup } from "./Inputs";
type Experiment = [string, Partial<Config>, string, string];
const tasks: Record<Mode, Experiment[]> = {
  linear: [
    ["Tìm 25, trả chỉ số nào?", {}, "Dò từ ô 0.", "Ô thứ năm có chỉ số 4."],
    [
      "Tìm 20, trả giá trị nào?",
      { target: "20" },
      "Xem có ô nào bằng 20.",
      "Dò hết dãy vẫn chưa gặp 20.",
    ],
    [
      "Hai số 7, trả chỉ số nào?",
      { array: "3, 7, 7, 12", target: "7" },
      "Dừng khi gặp lần đầu.",
      "Ô 1 khớp trước ô 2.",
    ],
  ],
  binary: [
    [
      "Tìm 25, trả chỉ số nào?",
      {},
      "Bắt đầu ở ô 3.",
      "Các ô giữa lần lượt là 3, 5 và 4.",
    ],
    [
      "Tìm 20, trả giá trị nào?",
      { target: "20" },
      "Theo dõi hai biên.",
      "Biên trái vượt biên phải.",
    ],
    [
      "Dãy rỗng trả về gì?",
      { array: "" },
      "Biên phải bằng −1.",
      "Không có ô nào để xét.",
    ],
  ],
  grid: [
    [
      "Tiến một ô, dừng ở (cột, hàng) nào?",
      { moves: "F" },
      "Bắt đầu ở (2, 3).",
      "Nhìn lên nên hàng giảm 1.",
    ],
    [
      "Quay phải rồi tiến, dừng ở đâu?",
      { moves: "PF" },
      "Quay giữ nguyên vị trí.",
      "Hướng phải làm cột tăng 1.",
    ],
    [
      "Tiến bốn lần, điều gì xảy ra?",
      { moves: "FFFF" },
      "Hàng đầu có chỉ số 0.",
      "Lệnh thứ tư vượt biên lưới.",
    ],
  ],
  points: [
    [
      "Cộng rồi nhân được bao nhiêu?",
      {},
      "Tính 2 + 3 trước.",
      "5 nhân 2 được 10.",
    ],
    [
      "Nhân rồi cộng được bao nhiêu?",
      { reverse: "1" },
      "Nhân đôi điểm đầu.",
      "4 cộng 3 được 7.",
    ],
    [
      "Bắt đầu từ −3 thì sao?",
      { start: "-3" },
      "Cộng 3 trước.",
      "Nhân 0 với 2 vẫn được 0.",
    ],
  ],
  quiz: [8, 6, 9].map((x) => [
    `Trả lời ${x}, máy nói gì?`,
    { answer: String(x) },
    "Tính 3 + 5.",
    "Chỉ 8 thỏa điều kiện bằng.",
  ]),
  score: [4, 5, 7].map((x) => [
    `Điểm ${x} có đạt không?`,
    { score: String(x) },
    "Kiểm tra cả trường hợp bằng 5.",
    "Dấu >= bao gồm điểm 5.",
  ]),
  draw: [
    [
      "Ba cạnh quay 120°, hình có kín?",
      { turns: "3", angle: "120" },
      "Tính tổng góc quay.",
      "Ba cạnh bằng nhau tạo tam giác đều.",
    ],
    [
      "Ba cạnh quay 90°, hình có kín?",
      { turns: "3" },
      "Hình vuông cần bốn cạnh.",
      "Còn thiếu cạnh thứ tư.",
    ],
    [
      "Bốn lần đi thẳng, hình có kín?",
      { angle: "0" },
      "Xem hướng sau mỗi lượt.",
      "Không đổi hướng nên đường đi là đoạn thẳng.",
    ],
  ],
  sum: [
    ["Tổng từ 1 đến trước 5?", {}, "Loại mốc 5.", "1 + 2 + 3 + 4 = 10."],
    [
      "Bước âm từ 5 đến trước 0, tổng là gì?",
      { from: "5", stop: "0", step: "-2" },
      "Mỗi lần giảm 2.",
      "5 + 3 + 1 = 9.",
    ],
    [
      "Bắt đầu và dừng ở 1, tổng là gì?",
      { stop: "1" },
      "Không lấy mốc dừng.",
      "Không có lượt cộng nào.",
    ],
  ],
};
export default function Experiments({
  mode,
  apply,
}: {
  mode: Mode;
  apply: (setup: Setup) => void;
}) {
  const [selected, choose] = useState<number>();
  const [guess, write] = useState("");
  const [feedback, show] = useState("");
  return (
    <div className="lab-tasks">
      {tasks[mode].map(([question, patch, hint, why], i) => {
        const config = { ...defaults, ...patch };
        const trace = simulate(mode, config);
        const answer = String(trace.frames.at(-1)?.output);
        const normalize = (s: string) => s.toLowerCase().replace(/[.!\s]/g, "");
        return (
          <section key={question}>
            <b>{question}</b>
            <button
              onClick={() => {
                choose(i);
                write("");
                show("");
                apply({ mode, config });
              }}
            >
              Dùng dữ liệu này
            </button>
            {selected === i && (
              <>
                <details>
                  <summary>Gợi ý</summary>
                  {hint}
                </details>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    show(
                      (normalize(guess) === normalize(answer)
                        ? "Đúng rồi. "
                        : "Hãy đối chiếu lại. ") +
                        answer +
                        " · " +
                        why,
                    );
                  }}
                >
                  <input
                    required
                    aria-label="Dự đoán kết quả"
                    placeholder="Dự đoán kết quả"
                    value={guess}
                    onChange={(e) => write(e.target.value)}
                  />
                  <button>Đối chiếu</button>
                </form>
                <p role="status">{feedback}</p>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
