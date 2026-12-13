import assert from "node:assert/strict";
import test from "node:test";
import { greedyLabs } from "../src/lib/advanced-greedy.ts";

const expected = [
  ["Lmax = -2, Tmax = 0", "Lmax = 3, Tmax = 3", "Lmax = 1, Tmax = 1"],
  ["Tổng C = 13", "Tổng C = 12", "Tổng C = 5"],
  [
    "Makespan = 5, cận dưới = 4.5",
    "Makespan = 7, cận dưới = 5.5",
    "Makespan = 3, cận dưới = 2",
  ],
  ["Tổng giá trị = 240", "Tổng giá trị = 280", "Tổng giá trị = 0"],
  ["Tổng giá trị = 12", "Tổng giá trị = 11", "Tổng giá trị = 2"],
  [
    "Tham lam: 3 đồng. Tối ưu: 2 đồng.",
    "Tham lam: 4 đồng. Tối ưu: 4 đồng.",
    "Tham lam: mắc kẹt. Tối ưu: 2 đồng.",
  ],
];

for (const [i, lab] of greedyLabs.entries()) {
  test(`${lab.title} trả kết quả đúng cho các ví dụ`, () => {
    assert.deepEqual(
      lab.examples.map(({ input }) => lab.run(input).at(-1)?.output),
      expected[i],
    );
    assert.throws(() => lab.run(""));
  });
}
