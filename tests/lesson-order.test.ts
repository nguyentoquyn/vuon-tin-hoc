import test from "node:test";
import assert from "node:assert/strict";
import curriculum from "../src/data/curriculum.json" with { type: "json" };
import { lessonOrder } from "../src/lib/lessonOrder.ts";

test("Mọi bài trước, bài sau và kiến thức nền đều tồn tại và không tạo vòng", () => {
  const all = new Set(curriculum.flatMap((r) => r.lessons));
  for (const slug of all) {
    for (const p of lessonOrder(slug).prerequisites) {
      assert(all.has(p) && p !== slug);
    }
    for (const direction of ["next", "previous"] as const) {
      const seen = new Set<string>();
      let cursor: string | undefined = slug;
      while (cursor) {
        assert(
          all.has(cursor) && !seen.has(cursor),
          slug + " " + direction + " " + cursor,
        );
        seen.add(cursor);
        cursor = lessonOrder(cursor)[direction];
      }
    }
  }
});
test("Thứ tự theo bài học trong chủ đề và không lặp lại bài dùng chung", () => {
  assert.equal(lessonOrder("tim-kiem").next, "sap-xep-noi-bot");
  assert.deepEqual(lessonOrder("tim-kiem").prerequisites, ["thuat-toan"]);
  assert.equal(lessonOrder("thu-tu-lenh").previous, undefined);
  assert.equal(lessonOrder("thu-tu-lenh").next, undefined);
  assert.deepEqual(lessonOrder("khong-co"), { prerequisites: [] });
});
test("C++ bắt đầu bằng nhập dữ liệu sau chương trình đầu tiên", () => {
  assert.equal(
    lessonOrder("cp10-cpp17-first-program").next,
    "cp10-cpp17-read-input",
  );
  assert.equal(
    lessonOrder("cp10-cpp17-read-input").previous,
    "cp10-cpp17-first-program",
  );
});
