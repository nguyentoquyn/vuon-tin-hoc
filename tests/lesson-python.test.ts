import test from "node:test";
import assert from "node:assert/strict";
import { isLessonLoopCandidate, lessonLoopExample } from "../src/lib/lessonPython.ts";

test("bàn thử lấy nguyên tên biến, số đầu và tham số từ ví dụ", () => {
  assert.deepEqual(lessonLoopExample("ket_qua = -7\nfor i in range(8, -2, -3):\n    ket_qua += i"), {
    initialRange: "8, -2, -3", variable: "i", accumulator: "ket_qua", initialTotal: "-7",
  });
  assert.deepEqual(lessonLoopExample("for i in range(4):\n    print(i)"), {
    initialRange: "4", variable: "i", outputOnly: true,
  });
});

test("hai vòng lặp in cặp biến có dữ liệu riêng", () => {
  assert.deepEqual(lessonLoopExample("for hang in range(1, 4):\n    for cot in range(1, 5):\n        print(hang, cot)"), {
    initialRange: "1, 4", variable: "hang", nested: { initialRange: "1, 5", variable: "cot" },
  });
});

test("chỉ nhận ví dụ mà bàn thử mô phỏng được toàn bộ thân lặp", () => {
  for (const code of [
    "for i in range(n):\n    print(i)",
    "for i in range(4):\n    if i == 2:\n        break",
    "tong = 0\nfor i in range(4):\n    tong += i\n    print(tong)",
    "for i in range(3):\n    for i in range(4):\n        print(i, i)",
  ]) assert.equal(lessonLoopExample(code), null);
});

test("nhận diện vòng lặp Python và tránh các ngôn ngữ khác", () => {
  assert.equal(isLessonLoopCandidate("con_lai = 3\nwhile con_lai > 0:\n    con_lai -= 1", "plaintext"), true);
  assert.equal(isLessonLoopCandidate("for so in [1, 2]:\n    if so == 1:\n        continue", "python"), true);
  assert.equal(isLessonLoopCandidate("a = [n*n for n in range(4)]", "python"), true);
  assert.equal(isLessonLoopCandidate("for (const x of xs) { console.log(x); }", "javascript"), false);
  assert.equal(isLessonLoopCandidate("# while True:\nprint('x')", "python"), false);
  assert.equal(isLessonLoopCandidate("[biểu_thức_mới for biến in dữ_liệu]", "text"), false);
});

