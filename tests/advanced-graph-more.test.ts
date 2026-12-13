import assert from "node:assert/strict";
import test from "node:test";
import { graphMoreLabs } from "../src/lib/advanced-graph-more.ts";

const run = (slug: string, input: string) => graphMoreLabs.find((lab) => lab.slug === slug)!.run(input);
const output = (slug: string, input: string) => run(slug, input).at(-1)!.output;

test("LCA Euler hoạt động với cả đoạn RMQ một phần tử và hai cây con", () => {
  const tree = "5\n1 2\n1 3\n2 4\n2 5";
  const slug = "icpc-cay-lca-rmq-euler";
  assert.match(output(slug, tree + "|4 4")!, /= 4/);
  assert.match(output(slug, tree + "|4 5")!, /= 2/);
  assert.match(output(slug, tree + "|3 5")!, /= 1/);
  assert.throws(() => run(slug, "4\n1 2\n1 2\n3 4|1 4"), /liên thông/);
});

test("Đếm cạnh trên đường cây bỏ qua truy vấn có hai đầu trùng nhau", () => {
  assert.equal(output("icpc-cay-tong-canh-qua-duong", "4\n2 1\n2 3\n4 3|1 4 2 4 3 3"),
    "2–1: 1 · 2–3: 2 · 4–3: 2");
});

test("Ghép đường tăng đổi cặp cũ để có đủ hai cặp", () => {
  assert.match(output("hien-thuc-bipartite-matching", "4\n1 3\n1 4\n2 3|2")!, /2: 2–3, 1–4/);
});

test("Hai thuật toán luồng đi qua cạnh ngược khi cần hủy một đơn vị luồng", () => {
  const input = "6\n1 2 1\n1 3 1\n2 4 1\n2 5 1\n3 4 1\n4 6 1\n5 6 1|1 6";
  for (const slug of ["icpc-luong-dinic", "luong-cuc-dai-edmonds-karp"]) {
    const frames = run(slug, input);
    assert.match(frames.at(-1)!.output!, /là 2/);
    assert(frames.some((frame) => frame.detail.includes("1, 3, 4, 2, 5, 6")));
  }
});

test("Euler xử lý cạnh song song và từ chối hai thành phần có cạnh", () => {
  const slug = "duong-di-euler";
  assert.equal(output(slug, "2\n1 2\n1 2"), "Đường đi Euler: 1, 2, 1.");
  assert.equal(output(slug, "4\n1 2\n1 2\n3 4\n3 4"), "Không có đường đi Euler.");
});

test("Quy hoạch động DAG hỗ trợ cạnh âm và từ chối chu trình", () => {
  const slug = "hsg11-dp-tren-do-thi-phu-thuoc";
  assert.equal(output(slug, "3\n1 2 -9\n1 3 -1\n3 2 -2|1"), "1: 0 · 2: -3 · 3: -1");
  assert.throws(() => run(slug, "2\n1 2 2\n2 1 7|1"), /chu trình/);
});
