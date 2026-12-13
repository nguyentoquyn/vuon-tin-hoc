import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inspect, audit } from "../scripts/audit-content.mjs";
const sample = (body: string) => `---
title: Mẫu
summary: Học thử
grades: [10]
topic: Dãy
keywords: [dãy]
---
${body}`;
const check = (body: string) => inspect("sheets/vi-du.md", sample(body));
test("Cho phép tiêu đề con và hàng rào mã lồng nhau", () => {
  const r = check("## Học\n### Thử\n~~~~text\n~~~\n## Nội dung\n~~~~");
  assert.deepEqual([r.errors, r.review], [[], []]);
});
test("Báo lỗi có vị trí cho mã và mục trống", () => {
  assert.match(check("~~~python\n1").errors.join(), /chưa đóng dòng 8/);
  assert.match(check("~~~\n~~~").errors.join(), /mã trống/);
  assert.match(check("## Cuối").errors.join(), /cuối trống/);
  assert.match(check("## Một\n## Hai\nThử").review.join(), /Mục trống/);
  assert(check("�").errors.length);
});
test("Phân biệt bản sao, nội dung tương tự và tệp sai thư mục", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "vt-audit-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const k of ["lessons", "sheets"]) mkdirSync(join(dir, k));
  const text = Array.from({ length: 40 }, (_, i) => "a" + i).join(" ");
  for (const [file, body] of [
    ["lessons/a", text],
    ["sheets/b", text],
    ["sheets/c", text + " thêm"],
    ["ngoai", text],
  ]) {
    writeFileSync(join(dir, file + ".md"), sample(body));
  }
  const r = audit(dir);
  assert(r.errors.some((e) => e.issue.includes("Trùng toàn bộ")));
  assert(r.errors.some((e) => e.issue.includes("Ngoài")));
  assert(r.review.some((e) => e.issue.includes("tương tự")));
});
