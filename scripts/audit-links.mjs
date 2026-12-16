import fs from "node:fs";
import { parse } from "yaml";
import ts from "typescript";
import { advancedLabs } from "../src/lib/advanced.ts";

const read = (p) =>
  fs.readFileSync(new URL("../src/" + p, import.meta.url), "utf8");
const rows = JSON.parse(read("data/curriculum.json"));
const issues = [];
function check(ok, source, message) {
  if (!ok) issues.push({ source, message });
}
function docs(dir) {
  const root = "content/" + dir + "/";
  const files = fs.readdirSync(new URL("../src/" + root, import.meta.url));
  const result = new Map();
  for (const name of files.filter((n) => n.endsWith(".md"))) {
    const text = read(root + name);
    const front = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!front) {
      check(false, root + name, "Thiếu frontmatter");
      continue;
    }
    try {
      result.set(name.slice(0, -3), parse(front[1]));
    } catch (e) {
      check(false, root + name, e.message);
    }
  }
  return result;
}
const lessons = docs("lessons"),
  sheets = docs("sheets");
const textbookModule = { exports: {} };
const textbookCrosswalkModule = { exports: {} };
const textbookCrosswalkJs = ts.transpile(read("data/thptA6Crosswalk.ts"), {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2020,
});
new Function("module", "exports", textbookCrosswalkJs)(
  textbookCrosswalkModule,
  textbookCrosswalkModule.exports,
);
const textbookIndexJs = ts.transpile(read("data/thptTextbookIndex.ts"), {
  module: ts.ModuleKind.CommonJS,
  target: ts.ScriptTarget.ES2020,
});
const textbookIndexRequire = (specifier) => {
  if (specifier === "./thptA6Crosswalk") return textbookCrosswalkModule.exports;
  throw new Error(`Import chưa được hỗ trợ trong audit: ${specifier}`);
};
new Function("module", "exports", "require", textbookIndexJs)(
  textbookModule,
  textbookModule.exports,
  textbookIndexRequire,
);
const textbookRows = textbookModule.exports.thptTextbookIndex ?? [];
// Read the literal registrations without loading the Astro-only content module.
const file = ts.createSourceFile(
  "resources.ts",
  read("lib/resources.ts"),
  ts.ScriptTarget.Latest,
);
const activities = new Map();
function collect(node) {
  if (ts.isObjectLiteralExpression(node)) {
    const entry = Object.fromEntries(
      node.properties.flatMap((p) =>
        ts.isPropertyAssignment(p) && ts.isStringLiteral(p.initializer)
          ? [[p.name.getText(file), p.initializer.text]]
          : [],
      ),
    );
    if (
      entry.slug &&
      entry.lesson &&
      ["mo-phong", "tro-choi"].includes(entry.kind)
    ) {
      const key = entry.kind + "/" + entry.slug;
      check(!activities.has(key), key, "Đăng ký hoạt động trùng");
      activities.set(key, entry);
    }
  }
  ts.forEachChild(node, collect);
}
collect(file);
const byId = new Map(),
  seenLessons = new Set(),
  seenSheets = new Set(),
  seenTextbookLessons = new Set(),
  seenTextbookSheets = new Set(),
  seenActivities = new Set();
let edges = 0;
for (const row of rows) {
  const { id, grade, prerequisites, activities: a } = row;
  check(!byId.has(id), id, "Trùng mã chủ đề");
  check(
    Number.isInteger(grade) && grade >= 3 && grade <= 12,
    id,
    "Lớp không hợp lệ",
  );
  check(row.lessons.length > 0, id, "Chủ đề không có bài");
  for (const [field, keys] of Object.entries({
    prerequisites,
    lessons: row.lessons,
    ...a,
  })) {
    check(
      Array.isArray(keys) && new Set(keys).size === keys.length,
      id,
      "Danh sách sai hoặc trùng trong " + field,
    );
  }
  for (const pre of prerequisites) {
    edges++;
    // Strict order excludes self references and cycles as well as unknown IDs.
    check(byId.has(pre), id, "Tiên quyết thiếu hoặc không đứng trước: " + pre);
    if (byId.has(pre))
      check(
        byId.get(pre).grade <= grade,
        id,
        "Tiên quyết thuộc lớp cao hơn: " + pre,
      );
  }
  byId.set(id, row);
  for (const key of row.lessons) {
    seenLessons.add(key);
    check(
      lessons.get(key)?.grades?.includes(grade),
      id,
      "Bài thiếu hoặc sai lớp: " + key,
    );
  }
  for (const key of a?.cheatsheets ?? []) {
    seenSheets.add(key);
    const sheet = sheets.get(key);
    check(
      sheet?.grades?.includes(grade),
      id,
      "Phiếu thiếu hoặc sai lớp: " + key,
    );
    if (sheet?.lesson)
      check(
        row.lessons.includes(sheet.lesson),
        id,
        "Phiếu không cùng chủ đề với bài: " + key + " → " + sheet.lesson,
      );
  }
  for (const [type, keys] of [
    ["mo-phong", a?.simulations],
    ["tro-choi", a?.games],
  ]) {
    for (const slug of keys ?? []) {
      const key = type + "/" + slug;
      const entry = activities.get(key);
      seenActivities.add(key);
      check(
        entry && row.lessons.includes(entry.lesson),
        id,
        "Hoạt động thiếu hoặc sai chủ đề: " + key,
      );
      if (entry?.cheatsheet)
        check(
          a.cheatsheets?.includes(entry.cheatsheet),
          id,
          "Không có phiếu cho " + key,
        );
    }
  }
}
for (const row of textbookRows) {
  for (const resource of row.reviewedResources ?? []) {
    const match = resource.url.match(/^\/(bai-hoc|cheatsheet)\/([a-z0-9-]+)\/$/);
    check(Boolean(match), row.id, "URL học liệu trong chỉ mục SGK không hợp lệ: " + resource.url);
    if (!match) continue;
    const [, route, slug] = match;
    const collection = route === "bai-hoc" ? lessons : sheets;
    check(collection.has(slug), row.id, "Học liệu trong chỉ mục SGK không tồn tại: " + resource.url);
    if (!collection.has(slug)) continue;
    if (route === "bai-hoc") seenTextbookLessons.add(slug);
    else seenTextbookSheets.add(slug);
  }
}
for (const key of activities.keys())
  check(seenActivities.has(key), key, "Hoạt động ngoài chương trình");
for (const key of lessons.keys())
  check(
    seenLessons.has(key) || seenTextbookLessons.has(key),
    "lessons/" + key,
    "Bài ngoài chương trình",
  );
for (const [key, sheet] of sheets) {
  check(
    seenSheets.has(key) || seenTextbookSheets.has(key),
    "sheets/" + key,
    "Phiếu ngoài chương trình",
  );
  if (sheet?.lesson)
    check(
      lessons.has(sheet.lesson),
      "sheets/" + key,
      "Thiếu bài " + sheet.lesson,
    );
}
const slugs = new Set();
for (const lab of advancedLabs) {
  const key = "mo-phong/" + lab.slug;
  check(!slugs.has(key) && !activities.has(key), key, "Trùng mô phỏng");
  slugs.add(key);
  check(
    lessons.has(lab.lesson) &&
      sheets.get(lab.cheatsheet)?.lesson === lab.lesson,
    key,
    "Mô phỏng không cùng cặp bài và phiếu: " +
      lab.lesson +
      " / " +
      lab.cheatsheet,
  );
}
console.log(
  JSON.stringify(
    {
      topics: rows.length,
      prerequisites: edges,
      lessons: lessons.size,
      sheets: sheets.size,
      activities: activities.size,
      advancedLabs: advancedLabs.length,
      issues,
    },
    null,
    2,
  ),
);
if (issues.length) process.exitCode = 1;
