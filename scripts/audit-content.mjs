import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parse } from "yaml";
import {
  lessonSchema,
  sheetSchema,
  resourceSlug,
} from "../src/lib/resourceContract.ts";

const normalize = (s) =>
  s.normalize("NFC").toLowerCase().replace(/\s+/gu, " ").trim();
export function inspect(file, raw) {
  const errors = [],
    review = [],
    lesson = file.startsWith("lessons/");
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const m = text.match(/^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/);
  if (!m) return { errors: ["Thiếu khối metadata"], review };
  let data;
  try {
    data = (lesson ? lessonSchema : sheetSchema).parse(parse(m[1]));
  } catch (e) {
    return { errors: [e.message], review };
  }
  if (!resourceSlug.safeParse(file.split("/").at(-1).slice(0, -3)).success)
    errors.push("Slug không hợp lệ");
  const body = text.slice(m[0].length);
  if (/^(?:Tra nhanh|Phiếu thực hành)\s*[:·–]\s*(?:Tra nhanh|Thực hành|Luyện sâu|Bài tập|Tình huống)\s*:/u.test(data.title))
    review.push("Tiêu đề có nhiều nhãn lồng nhau");
  if (body.includes("Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra."))
    review.push("Mục tiêu cần gắn với nhiệm vụ cụ thể");
  // Only pair adjacent sections. Other headings may describe unrelated activities.
  const parts = body.replace(/^\x60{3}.*\n[\s\S]*?^\x60{3}\s*$/gm, "").split(/^## +/m);
  for (let i = 1; i < parts.length - 1; i++) {
    if (!/^(Luyện tập|Bài tập|Tự kiểm tra)\s*\n/.test(parts[i]) ||
        !/^Đáp án\s*\n/.test(parts[i + 1])) continue;
    const numbers = s => Array.from(s.matchAll(/^(\d+)[.)]\s+\S/gm), m => m[1]);
    const q = numbers(parts[i]), a = numbers(parts[i+1]);
    if (q.length && a.length && q.join() !== a.join())
      review.push("Kiểm tra thứ tự câu hỏi và đáp án " + q.join() + " / " + a.join());
  }
  if (!body.trim()) errors.push("Thiếu nội dung");
  if (/[\uFFFD\u0000]/u.test(text) || /^(<<<<<<< |>>>>>>> )/m.test(text))
    errors.push("Ký tự hỏng hoặc xung đột chưa xử lý");
  if (
    !data.keywords.length ||
    new Set(data.keywords.map(normalize)).size !== data.keywords.length
  )
    review.push("Kiểm tra từ khóa trống hoặc lặp");
  if (new Set(data.grades).size !== data.grades.length)
    errors.push("Lớp bị lặp");
  let fence,
    line = m[0].split("\n").length,
    sections = 0,
    emptyHeading;
  for (const s of body.split("\n")) {
    const marker = s.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (fence) {
      if (marker && marker[1].startsWith(fence.marker) && !marker[2].trim()) {
        if (!fence.content) errors.push("Khối mã trống dòng " + fence.line);
        fence = undefined;
      } else if (s.trim()) fence.content = true;
    } else if (marker) {
      fence = { marker: marker[1], line };
      emptyHeading = null;
    } else if (/^#{1,6}\s/.test(s)) {
      const depth = s.match(/^#+/)[0].length;
      if (emptyHeading && depth <= emptyHeading.depth)
        review.push("Mục trống dòng " + emptyHeading.line);
      emptyHeading = { line, depth };
      if (/^## /.test(s)) sections++;
    } else if (s.trim()) {
      emptyHeading = null;
      if (/\b(?:TODO|FIXME|lorem ipsum)\b|\[(?:bổ sung|chưa viết)\]/iu.test(s))
        review.push("Có thể là nội dung tạm dòng " + line);
    }
    line++;
  }
  if (fence) errors.push("Khối mã chưa đóng dòng " + fence.line);
  if (emptyHeading) errors.push("Mục cuối trống dòng " + emptyHeading.line);
  if (lesson && sections < 2) review.push("Thiếu cấu trúc bài học");
  return { errors, review, title: data.title, body };
}

export function audit(root) {
  const errors = [],
    review = [],
    counts = { lessons: 0, sheets: 0 },
    titles = new Map(),
    bodies = new Map(),
    index = new Map(),
    sizes = new Map();
  for (const file of readdirSync(root, { recursive: true })
    .map((s) => s.replaceAll("\\", "/"))
    .filter((s) => /\.mdx?$/i.test(s))
    .sort()) {
    if (!/^(lessons|sheets)\/[^/]+\.md$/.test(file)) {
      errors.push({ file, issue: "Ngoài bộ nạp Astro" });
      continue;
    }
    const kind = file.split("/")[0];
    counts[kind]++;
    const r = inspect(file, readFileSync(resolve(root, file), "utf8"));
    for (const issue of r.errors) errors.push({ file, issue });
    for (const issue of r.review) review.push({ file, issue });
    if (!r.body) continue;
    for (const [map, key, issue] of [
      [titles, kind + normalize(r.title), "Trùng tiêu đề"],
      [bodies, r.body.trim().normalize("NFC").replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n"), "Trùng toàn bộ nội dung"],
    ]) {
      if (map.has(key)) errors.push({ file, issue, other: map.get(key) });
      else map.set(key, file);
    }
    // Compare overlapping sequences of five words without enumerating every pair.
    const words = normalize(r.body).split(" ");
    const grams = new Set();
    for (let i = 4; i < words.length; i++)
      grams.add(words.slice(i - 4, i + 1).join(" "));
    sizes.set(file, grams.size);
    const hits = new Map();
    for (const gram of grams) {
      const list = index.get(gram) ?? [];
      for (const prev of list) hits.set(prev, (hits.get(prev) ?? 0) + 1);
      list.push(file);
      index.set(gram, list);
    }
    for (const [other, n] of hits) {
      const score = n / (grams.size + sizes.get(other) - n);
      if (n >= 20 && score >= 0.65)
        review.push({
          file,
          other,
          issue: "Nội dung tương tự",
          score: +score.toFixed(3),
        });
    }
  }
  for (const [kind, n] of Object.entries(counts))
    if (!n) errors.push({ file: kind, issue: "Bộ sưu tập trống" });
  return { counts, errors, review };
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const result = audit("src/content");
  mkdirSync(".astro", { recursive: true });
  writeFileSync(".astro/content-audit.json", JSON.stringify(result, null, 2));
  console.log(
    result.counts,
    "Lỗi",
    result.errors.length,
    "Cần xem xét",
    result.review.length,
    ".astro/content-audit.json",
  );
  if (result.errors.length) {
    console.error(result.errors.slice(0, 10));
    process.exitCode = 1;
  }
}
