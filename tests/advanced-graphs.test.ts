import assert from "node:assert/strict";
import test from "node:test";
import { graphLabs } from "../src/lib/advanced-graphs.ts";

const lab = (slug: string) =>
  graphLabs.find((candidate) => candidate.slug === slug)!;
const result = (slug: string, input: string) => lab(slug).run(input).at(-1)!;

test("mọi mẫu đồ thị sinh khung hợp lệ, chỉ đúng dòng mã và có kết quả", () => {
  assert.equal(graphLabs.length, 13);
  for (const graph of graphLabs) {
    assert.equal(graph.examples.length, 3);
    for (const example of graph.examples) {
      const frames = graph.run(example.input);
      assert.ok(frames.at(-1)?.output, graph.slug);
      for (const frame of frames) {
        assert.ok(graph.code[frame.line], graph.slug);
        for (const node of frame.graph!.nodes)
          assert.ok(
            node.x >= 0 && node.x <= 100 && node.y >= 0 && node.y <= 100,
          );
        for (const i of frame.graph!.activeEdges ?? [])
          assert.ok(frame.graph!.edges[i]);
      }
    }
  }
});

test("Dijkstra và 0–1 BFS xử lý đường vòng rẻ hơn và đỉnh không tới được", () => {
  const input = "5;1 2 1;1 3 0;3 2 0;2 4 1";
  assert.deepEqual(result("dijkstra", input).values, [0, 0, 0, 1, "∞"]);
  assert.deepEqual(result("0-1-bfs", input).values, [0, 0, 0, 1, "∞"]);
  assert.throws(() => result("dijkstra", "2;1 2 -1"), /trọng số/);
  assert.throws(() => result("0-1-bfs", "2;1 2 2"), /trọng số/);
});

test("Bellman–Ford phân biệt chu trình âm đi được và không đi được", () => {
  assert.match(
    result("bellman-ford", "4;1 2 1;2 3 -4;3 2 1").output!,
    /chu trình âm/,
  );
  assert.deepEqual(result("bellman-ford", "4;1 2 1;3 4 -2;4 3 1").values, [
    0,
    1,
    "∞",
    "∞",
  ]);
});

test("Floyd–Warshall giữ cạnh song song nhẹ nhất và tìm đường qua đỉnh trung gian", () => {
  const frame = result("floyd-warshall", "3;1 2 1;1 2 8;2 3 2;1 3 5");
  assert.deepEqual(frame.values, [0, 1, 3, "∞", 0, 2, "∞", "∞", 0]);
  assert.match(
    result("floyd-warshall", "2;1 2 -2;2 1 1").output!,
    /chu trình âm/,
  );
});

test("low-link dùng mã cạnh cha để giữ đúng cạnh song song", () => {
  assert.equal(result("cau-do-thi", "3;1 2;1 2;2 3").output, "Cầu: 2–3");
  assert.equal(
    result("diem-khop-do-thi", "3;1 2;1 2;2 3").output,
    "Điểm khớp: 2",
  );
  assert.equal(
    result("diem-khop-do-thi", "4;1 2;1 3;1 4").output,
    "Điểm khớp: 1",
  );
});

test("Kahn phát hiện chu trình và Kosaraju gán nhãn đúng vùng", () => {
  assert.equal(
    result("sap-xep-topo", "4;1 2;2 3;3 2").output,
    "Có chu trình có hướng",
  );
  const frame = result("kosaraju", "5;1 2;2 1;2 3;3 4;4 3;4 5");
  assert.equal(frame.output, "3 thành phần liên thông mạnh");
  assert.deepEqual(frame.values, [1, 1, 2, 2, 3]);
});
