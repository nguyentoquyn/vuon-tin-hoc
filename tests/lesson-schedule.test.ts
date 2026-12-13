import assert from "node:assert/strict";
import test from "node:test";
import {
  dayIndex,
  parseReview,
  reviewLabel,
  reviewQueue,
  scheduleReview,
} from "../src/lib/lessonSchedule.ts";

test("Lịch ôn dùng ngày địa phương kể cả khi đổi tháng và năm", () => {
  const today = dayIndex(new Date(2026, 11, 31, 23, 59));
  assert.equal(dayIndex(new Date(2027, 0, 1, 0, 1)), today + 1);
  assert.equal(reviewLabel(today + 3, today), "Ôn ngày 3/1");
  assert.equal(reviewLabel(today + 1, today), "Ôn vào ngày mai");
});
test("Chỉ nới lịch sau khi ôn thành công đúng hoặc trễ hạn", () => {
  const first = scheduleReview(null, 100);
  assert.deepEqual(first, { due: 101, stage: 0 });
  assert.deepEqual(scheduleReview(first, 100), first);
  const second = scheduleReview(first, 104);
  assert.deepEqual(second, { due: 107, stage: 1 });
  assert.deepEqual(scheduleReview(second, 107), { due: 114, stage: 2 });
  assert.deepEqual(scheduleReview({ due: 500, stage: 4 }, 501), {
    due: 531,
    stage: 4,
  });
});
test("Không làm mất tiến độ cũ khi không có dữ liệu lịch hợp lệ", () => {
  for (const raw of [
    "null",
    "{",
    "",
    null,
    '{"due":-1,"stage":0}',
    '{"due":3,"stage":8}',
  ])
    assert.equal(parseReview(raw), null);
  assert.deepEqual(parseReview('{"due":3,"stage":1}'), { due: 3, stage: 1 });
});
test("Ưu tiên bài còn vướng rồi đến ngày hẹn sớm nhất", () => {
  const rows = [
    { slug: "a", state: "done", review: { stage: 1, due: 4 } },
    { slug: "b", state: "later", review: null },
    { slug: "c", state: "done", review: { due: 2, stage: 0 } },
    { slug: "d", state: "done", review: null },
    { slug: "e", state: "done", review: { due: 5, stage: 1 } },
  ];
  assert.deepEqual(
    reviewQueue(rows, 4).map((r) => r.slug),
    ["b", "c", "a"],
  );
});
