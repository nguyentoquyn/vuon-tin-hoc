import assert from "node:assert/strict";
import test from "node:test";
import { searchExtraLabs } from "../src/lib/advanced-search-extra.ts";

const [submasks, meet, propagate, inversions] = searchExtraLabs;

test("duyệt mask 0 đúng một lần và chỉ chọn các bit hợp lệ", () => {
  assert.equal(submasks.run("0").at(-1)?.output, "1 submask");
  const listed = submasks.run("10110").filter((frame) => frame.line === 1);
  assert.deepEqual(
    listed.map((frame) => frame.values?.join("")),
    ["10110", "10100", "10010", "10000", "00110", "00100", "00010", "00000"],
  );
});

test("chia đôi giữ các tập con trùng tổng và cả tập rỗng", () => {
  assert.equal(meet.run("2 | 1 1 1").at(-1)?.output, "3 tập con");
  assert.equal(meet.run("0 | 2 -2 0 4").at(-1)?.output, "4 tập con");
});

test("lan truyền phát hiện xung đột và giữ miền ban đầu khi quay lui", () => {
  assert.equal(propagate.run("1; 1; 2 3").at(-1)?.output, "Vô nghiệm");
  const frames = propagate.run("1 2; 1 3; 1 3");
  assert(frames.some((frame) => frame.line === 2));
  assert.deepEqual(frames[0].values, ["1, 2", "1, 3", "1, 3"]);
  assert.equal(frames.at(-1)?.output, "X1=2, X2=1, X3=3");
});

test("hoán vị dựng được có đúng k nghịch thế ở mọi k cho n nhỏ", () => {
  for (let n = 1; n <= 7; n++) {
    for (let k = 0; k <= (n * (n - 1)) / 2; k++) {
      const values = inversions.run(`${n} ${k}`).at(-1)!.values as number[];
      assert.equal(new Set(values).size, n);
      const count = values.reduce(
        (sum, value, i) =>
          sum + values.slice(i + 1).filter((other) => other < value).length,
        0,
      );
      assert.equal(count, k);
    }
  }
  assert.throws(() => inversions.run("4 7"));
});
