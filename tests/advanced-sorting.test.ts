import { strict as assert } from "node:assert";
import test from "node:test";
import { sortingLabs } from "../src/lib/advanced-sorting.ts";

function run(slug: string, input: string) {
  const lab = sortingLabs.find((candidate) => candidate.slug === slug);
  assert.ok(lab);
  return lab.run(input);
}

test("các lượt sắp xếp giữ số lần xuất hiện của phần tử trùng", () => {
  for (const lab of sortingLabs.filter(({ category }) => category === "sort")) {
    assert.deepEqual(
      lab.run("8, 2, 2, 7, 0, 8, 5").at(-1)?.values,
      [0, 2, 2, 5, 7, 8, 8],
      lab.slug,
    );
    assert.deepEqual(lab.run("").at(-1)?.values, [], lab.slug);
  }
});

test("ngăn xếp và deque phân biệt giá trị trùng", () => {
  assert.deepEqual(
    run("ngan-xep-don-dieu", "3, 3, 5, 2").at(-1)?.values,
    [5, 5, -1, -1],
  );
  assert.equal(
    run("cua-so-truot-cuc-dai-bang-hang-doi", "1, 3, -1, -3, 5, 3, 6, 7; 3").at(
      -1,
    )?.output,
    "Các cực đại: [3, 3, 5, 5, 6, 7].",
  );
});

test("Fenwick và cây đoạn phản ánh cập nhật âm và khoảng rỗng", () => {
  assert.equal(
    run("cay-fenwick-tong-tich-luy", "7; add 5 4; add 5 -6; sum 0; sum 7").at(
      -1,
    )?.output,
    "Các tổng tiền tố: [0, -2].",
  );
  assert.equal(
    run(
      "cay-doan-truy-van-khoang",
      "4, 2, 7, 1, 5; sum 1 5; set 2 -3; sum 1 5; sum 2 2",
    ).at(-1)?.output,
    "Các tổng đoạn: [15, 5, 0].",
  );
});

test("DSU hoàn tác khôi phục theo đúng thứ tự mốc lồng nhau", () => {
  assert.equal(
    run(
      "dsu-hoan-tac-ghep-nhom-ve-moc",
      "4; mark; join 0 1; mark; join 1 2; undo; ask 0 1; ask 0 2; undo; ask 0 1",
    ).at(-1)?.output,
    "Kết quả truy vấn: cùng nhóm, khác nhóm, khác nhóm.",
  );
  assert.throws(() => run("dsu-hoan-tac-ghep-nhom-ve-moc", "4; undo"), /mốc/);
});

test("mọi ví dụ của lô sắp xếp và cấu trúc dữ liệu sinh bước hợp lệ", () => {
  for (const lab of sortingLabs) {
    for (const { input } of lab.examples) {
      const frames = lab.run(input);
      assert.ok(frames.at(-1)?.output, lab.slug);
      for (const frame of frames) {
        assert.ok(frame.line >= 0 && frame.line < lab.code.length, lab.slug);
        for (const index of frame.active ?? [])
          assert.ok(
            index >= 0 && index < (frame.values?.length ?? 0),
            lab.slug,
          );
        if (frame.labels)
          assert.equal(frame.labels.length, frame.values?.length, lab.slug);
      }
    }
  }
});
