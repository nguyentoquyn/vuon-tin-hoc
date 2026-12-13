import assert from "node:assert/strict";
import test from "node:test";
import {
  buildResourceCatalog,
  lessonSchema,
  markdownResourceId,
  sheetSchema,
  type ActivityDefinition,
} from "../src/lib/resourceContract.ts";

const lesson = {
  id: "tim-kiem",
  data: {
    title: "Tìm kiếm trong dãy",
    summary: "Thử tìm một số trong dãy đã sắp xếp.",
    grades: [7],
    topic: "Thuật toán tìm kiếm",
    keywords: ["tìm kiếm nhị phân"],
  },
};
const sheet = {
  id: "tim-kiem",
  data: { ...lesson.data, title: "Tra nhanh tìm kiếm", lesson: lesson.id },
};
const simulation = {
  kind: "mo-phong",
  slug: "tim-kiem",
  title: "Từng bước tìm kiếm",
  summary: "Quan sát ô đang xét.",
  lesson: lesson.id,
} satisfies ActivityDefinition;
const game = {
  ...simulation,
  kind: "tro-choi",
  slug: "doan-buoc",
  title: "Đoán bước tiếp theo",
  summary: "Chọn ô mà thuật toán sắp kiểm tra.",
} satisfies ActivityDefinition;

test("frontmatter có đủ trường và lớp hợp lệ", () => {
  assert.deepEqual(lessonSchema.parse(lesson.data), lesson.data);
  assert.deepEqual(sheetSchema.parse(sheet.data), sheet.data);
  assert.ok(sheetSchema.safeParse(lesson.data).success);

  for (const field of Object.keys(lesson.data)) {
    const missingField = { ...lesson.data, [field]: undefined };
    assert.equal(lessonSchema.safeParse(missingField).success, false, field);
    assert.equal(sheetSchema.safeParse(missingField).success, false, field);
  }
  assert.equal(lessonSchema.safeParse({ ...lesson.data, grades: [13] }).success, false);
  assert.equal(lessonSchema.safeParse({ ...lesson.data, summary: "  " }).success, false);
  assert.equal(sheetSchema.safeParse({ ...sheet.data, lesson: "../tim-kiem" }).success, false);
});

test("tên tệp Markdown cung cấp slug cố định", () => {
  assert.equal(markdownResourceId({ entry: "tim-kiem.md", data: lesson.data }), lesson.id);
  assert.throws(() => markdownResourceId({ entry: "Tìm kiếm.md", data: {} }), /tên tệp/);
  assert.throws(() => markdownResourceId({ entry: "tim-kiem.md", data: { slug: "khac" } }), /frontmatter/);
});

test("bốn loại học liệu tạo thẻ và route từ cùng một danh mục", () => {
  const entries = buildResourceCatalog({ lessons: [lesson], sheets: [sheet], activities: [simulation, game] });
  const { grades, topic, keywords } = lesson.data;
  assert.deepEqual(entries.map(({ card }) => card), [
    { ...lesson.data, kind: "Bài học", url: "/bai-hoc/tim-kiem/" },
    { ...lesson.data, title: sheet.data.title, kind: "Cheatsheet", url: "/cheatsheet/tim-kiem/" },
    { title: simulation.title, summary: simulation.summary, grades, topic, keywords, kind: "Mô phỏng", url: "/mo-phong/tim-kiem/" },
    { title: game.title, summary: game.summary, grades, topic, keywords, kind: "Trò chơi", url: "/tro-choi/doan-buoc/" },
  ]);
  for (const entry of entries.slice(1)) assert.equal(entry.lesson, lesson.id);
  const sameSlugGame = { ...game, slug: lesson.id };
  assert.equal(
    buildResourceCatalog({ lessons: [lesson], sheets: [sheet], activities: [simulation, sameSlugGame] }).length,
    4,
  );
});

test("từ chối slug trùng trong cùng loại", () => {
  const inputs = { lessons: [lesson], sheets: [sheet], activities: [simulation, game] };
  assert.throws(() => buildResourceCatalog({ ...inputs, lessons: [lesson, lesson] }), /Trùng slug học liệu: \/bai-hoc\/tim-kiem\//);
  assert.throws(() => buildResourceCatalog({ ...inputs, sheets: [sheet, sheet] }), /Trùng slug học liệu: \/cheatsheet\/tim-kiem\//);
  assert.throws(() => buildResourceCatalog({ ...inputs, activities: [simulation, simulation] }), /Trùng slug học liệu: \/mo-phong\/tim-kiem\//);
});

test("chỉ ghép hoạt động hoặc cheatsheet với bài đã tồn tại", () => {
  const missingLesson = "bai-chua-co";
  assert.throws(() => buildResourceCatalog({
    lessons: [lesson], sheets: [], activities: [{ ...game, lesson: missingLesson }],
  }), /\/tro-choi\/doan-buoc\/: thiếu bài học \/bai-hoc\/bai-chua-co\//);
  assert.throws(() => buildResourceCatalog({
    lessons: [lesson], sheets: [{ ...sheet, data: { ...sheet.data, lesson: missingLesson } }], activities: [],
  }), /\/cheatsheet\/tim-kiem\/: thiếu bài học \/bai-hoc\/bai-chua-co\//);
});
