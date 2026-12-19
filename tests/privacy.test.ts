import test from "node:test";
import assert from "node:assert/strict";
import { advancedLabs } from "../src/lib/advanced.ts";
import { clearLearningData } from "../src/lib/clearLearningData.ts";
import slugs from "../src/data/privacy-labs.json" with { type: "json" };

test("Danh mục xóa lịch sử bao phủ mọi mô phỏng nâng cao", () => {
  for (const lab of advancedLabs) assert.ok(slugs.includes(lab.slug), lab.slug);
});

function bucket(...keys: string[]) {
  const data: Record<string, string> = Object.fromEntries(keys.map(key => [key, "1"]));
  Object.defineProperty(data, "removeItem", { value: (key: string) => delete data[key] });
  return data as unknown as Storage;
}

test("Chỉ xóa nhóm đã chọn, giữ giao diện và khóa không thuộc Vườn Tin", () => {
  const keep = ["recent:other", "gallery:v1:other", "vuon-tin-theme", "other"];
  const progress = ["vt-recall-1", "vt-path:goal", "vt-path:lesson:tim-kiem", "vt-path:schedule:bfs",
    "vt-path:simulation:bfs", "vt-path:game:bfs", "vt-path:title:bfs",
    "gallery:v1:tim-kiem", "tin-hoc-bookmarks", "vt-reading-pins-v1", "vuon-tin-game-v1"];
  const storage = {
    localStorage: bucket(...keep, ...progress, "vt-class-plan-1", "recent:bfs", "recent:tim-kiem", "vt-quick-history", "vt-usage-1"),
    sessionStorage: bucket("vt-reading", "other"),
  };
  clearLearningData(storage, new Set(["history"]));
  assert.deepEqual(Object.keys(storage.localStorage), [...keep, ...progress, "vt-class-plan-1"]);
  assert.deepEqual(Object.keys(storage.sessionStorage), ["other"]);
  clearLearningData(storage, new Set(["progress"]));
  assert.deepEqual(Object.keys(storage.localStorage), [...keep, "vt-class-plan-1"]);
  clearLearningData(storage, new Set(["plan"]));
  assert.deepEqual(Object.keys(storage.localStorage), keep);
});
