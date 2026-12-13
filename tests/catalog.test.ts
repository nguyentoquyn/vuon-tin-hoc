import assert from "node:assert/strict";
import test from "node:test";
import { BOOKMARK_KEY, createBookmarkStore } from "../src/lib/bookmarks.ts";
import {
  emptyFilters,
  indexCatalog,
  matchCatalog,
  readCatalogFilters,
  writeCatalogFilters,
} from "../src/lib/catalogFilters.ts";
import type { ResourceCard } from "../src/lib/resourceContract.ts";

const lesson = {
  url: "/bai-hoc/re-nhanh/",
  title: "Điều kiện và rẽ nhánh",
  summary: "Chọn câu lệnh theo điểm số.",
  grades: [5],
  kind: "Bài học",
  topic: "Cấu trúc điều khiển",
  keywords: ["nếu thì"],
} satisfies ResourceCard;
const simulation = { ...lesson, url: "/mo-phong/re-nhanh/", grades: [8], kind: "Mô phỏng" } satisfies ResourceCard;
const index = indexCatalog([lesson, simulation]);

test("tìm có dấu và không dấu trong tiêu đề, mô tả, chủ đề và từ khóa", () => {
  for (const q of ["Điều kiện", "dieu kien", "điểm số", "diem so", "CẤU TRÚC", "neu thi"]) {
    assert.deepEqual(matchCatalog(index, { ...emptyFilters, q }), [lesson, simulation], q);
  }
  assert.deepEqual(matchCatalog(index, { ...emptyFilters, q: "không có trong danh mục" }), []);
});

test("đọc bốn tham số, áp dụng bộ lọc cùng nhau rồi xóa đúng tham số", () => {
  const params = new URLSearchParams("q=dieu+kien&grade=5&topic=cau-truc-dieu-khien&kind=bai-hoc&ref=lop");
  const filters = readCatalogFilters(params, [lesson.topic], [lesson.kind, simulation.kind]);
  assert.deepEqual(filters, { q: "dieu kien", grade: "5", topic: lesson.topic, kind: lesson.kind });
  assert.deepEqual(matchCatalog(index, filters), [lesson]);
  assert.deepEqual(matchCatalog(index, filters, new Set([simulation.url])), []);
  assert.deepEqual(matchCatalog(index, emptyFilters, new Set([simulation.url])), [simulation]);
  writeCatalogFilters(params, filters);
  assert.deepEqual(readCatalogFilters(params, [lesson.topic], [lesson.kind, simulation.kind]), filters);
  writeCatalogFilters(params, emptyFilters);
  assert.equal(params.toString(), "ref=lop");
});

test("đánh dấu đọc bản mới nhất, giữ liên kết cũ và khôi phục JSON lỗi", () => {
  const storage = new Map([[BOOKMARK_KEY, "không phải JSON"]]);
  const getStorage = () => ({
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => { storage.set(key, value); },
  });
  const store = createBookmarkStore(getStorage);
  assert.deepEqual(store.read(), []);
  assert.deepEqual(store.toggle(lesson.url), [lesson.url]);
  assert.deepEqual(createBookmarkStore(getStorage).read(), [lesson.url]);

  storage.set(BOOKMARK_KEY, JSON.stringify([lesson.url.slice(0, -1), simulation.url, null, "sai"]));
  assert.deepEqual(store.toggle(lesson.url), [simulation.url]);
  assert.equal(storage.get(BOOKMARK_KEY), JSON.stringify([simulation.url]));
});

test("đánh dấu trong bộ nhớ khi đọc hoặc ghi localStorage bị chặn", () => {
  const blocked = () => { throw new Error("Storage unavailable"); };
  const deniedRead = createBookmarkStore(blocked);
  assert.deepEqual(deniedRead.toggle(lesson.url), [lesson.url]);
  assert.deepEqual(deniedRead.read(), [lesson.url]);
  assert.deepEqual(deniedRead.toggle(lesson.url), []);

  const deniedWrite = createBookmarkStore(() => ({
    getItem: () => JSON.stringify([lesson.url]),
    setItem: blocked,
  }));
  assert.deepEqual(deniedWrite.toggle(simulation.url), [lesson.url, simulation.url]);
  assert.deepEqual(deniedWrite.read(), [lesson.url, simulation.url]);
  assert.deepEqual(deniedWrite.toggle(lesson.url), [simulation.url]);
});
import { packCatalog, unpackCatalog } from "../src/lib/catalogPayload.ts";

test("đóng gói danh mục giữ nguyên dữ liệu và không đóng thẻ script", () => {
  const items = [lesson, simulation, {
    ...lesson, url: "/bai-hoc/html/", topic: "HTML", contest: true as const,
    title: "Thẻ </script>", keywords: ["<script>"],
  }];
  const packed = packCatalog(items);
  assert.ok(!packed.includes("<"));
  const restored = unpackCatalog(packed);
  assert.deepEqual(restored.items, items);
  assert.deepEqual(restored.topics, [lesson.topic, "HTML"]);
});
