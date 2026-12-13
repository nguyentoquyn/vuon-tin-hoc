import assert from "node:assert/strict";
import test from "node:test";
import { treesExtraLabs } from "../src/lib/advanced-trees-extra.ts";

function output(slug: string, input: string) {
  const lab = treesExtraLabs.find((candidate) => candidate.slug === slug);
  assert(lab);
  return lab.run(input).at(-1)?.output;
}

test("phân loại MST loại khuyên và phân biệt cạnh song song với cầu", () => {
  assert.equal(
    output(
      "icpc-cay-khung-kiem-dinh-canh-bat-buoc",
      "3;1 1 0;1 2 1;2 1 1;2 3 2;1 3 3",
    ),
    "1: Không; 2: Có thể; 3: Có thể; 4: Bắt buộc; 5: Không",
  );
});

test("đi ngược thời gian giữ cạnh song song còn lại trong DSU", () => {
  assert.equal(
    output("icpc-xoa-canh-chay-nguoc-thoi-gian", "3;1 2;1 2;2 3|1 2 3"),
    "Số thành phần sau từng lần xóa: 1, 2, 3.",
  );
});

test("Tarjan và trạng thái cửa sổ Euler xử lý chung tổ tiên và truy vấn một đỉnh", () => {
  const tree = "7;1 2;1 3;2 4;2 5;3 6;6 7";
  assert.equal(
    output("icpc-tarjan-lca-ngoai-tuyen", tree + "|4 7 4 2 5 5"),
    "Các LCA theo thứ tự: 1, 2, 5.",
  );
  assert.equal(
    output("icpc-mo-tren-cay-doi-trang-thai", tree + "|7 4"),
    "Đỉnh thuộc đường: 1, 2, 3, 4, 6, 7.",
  );
  assert.equal(
    output("icpc-mo-tren-cay-doi-trang-thai", tree + "|6 6"),
    "Đỉnh thuộc đường: 6.",
  );
});

test("khoảng cách ngắn nhất theo DAG cho phép cạnh âm và từ chối chu trình", () => {
  assert.equal(
    output("duong-di-ngan-nhat-tren-dag", "4;1 2 3;1 3 4;2 3 -9;3 4 2|1"),
    "Khoảng cách từ 1: 0, 3, -6, -4.",
  );
  assert.throws(
    () => output("duong-di-ngan-nhat-tren-dag", "2;1 2 -3;2 1 1|1"),
    /DAG/,
  );
  assert.throws(
    () => output("icpc-do-thi-duong-di-bat-buoc-qua-canh", "2;1 2 0|1 2"),
    /dương/,
  );
});

test("centroid tìm đúng khoảng cách theo mốc gần nhất", () => {
  const tree = "7;1 2;1 3;2 4;2 5;3 6;6 7";
  for (const [vertex, distance] of [2, 1, 2, 2, 0, 1, 0].entries()) {
    assert.equal(
      output(
        "centroid-decomposition-truy-van-dinh-danh-dau-gan-nhat",
        tree + `|${vertex + 1} 5 7`,
      ),
      `Khoảng cách gần nhất là ${distance}.`,
    );
  }
});
