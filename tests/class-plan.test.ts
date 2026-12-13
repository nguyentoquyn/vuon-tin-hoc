import test from "node:test";
import assert from "node:assert/strict";
import { decodePlan, encodePlan } from "../src/lib/classPlan.ts";
const items = new Map([
  [
    "bai-hoc-test",
    {
      id: "bai-hoc-test",
      title: "Thử",
      url: "/bai-hoc/test/",
      kind: "Bài học",
      grades: [6],
    },
  ],
]);
test("Tiết học giữ tên tiếng Việt, ký tự đặc biệt và thời lượng", () => {
  const plan = {
    title: "Bài 1 & 2 · #A",
    steps: [{ id: "bai-hoc-test", minutes: 45 }],
  };
  assert.deepEqual(decodePlan(encodePlan(plan), items), plan);
});
test("Từ chối liên kết tiết học sai phiên bản, lặp mục, sai thời lượng hoặc ngoài danh mục", () => {
  for (const hash of [
    "#v2&ten=A",
    "#v1&buoc=bai-hoc-test.0",
    "#v1&buoc=bai-hoc-test.100",
    "#v1&buoc=abc.5",
    "#v1&buoc=bai-hoc-test.2&buoc=bai-hoc-test.5",
    "#v1&buoc=https://example.org.3",
  ])
    assert.equal(decodePlan(hash, items), null);
});
