import assert from "node:assert/strict";
import test from "node:test";
import { scheduleAfter, validSchedule, type Schedule } from "../src/lib/recallSchedule.ts";
import { dayIndex } from "../src/lib/lessonSchedule.ts";

test("Lịch ôn tăng dần, giữ tối đa 60 ngày và tính lại từ ngày thực sự ôn", () => {
  let today = 20_000;
  let schedule: Schedule | undefined;
  const intervals = [1, 3, 7, 14, 30, 60, 60];
  for (const [index, days] of intervals.entries()) {
    schedule = scheduleAfter(schedule, "remember", today);
    assert.deepEqual(schedule, {stage: Math.min(index + 1, 6), last: today, due: today + days});
    assert(validSchedule(schedule));
    today = schedule.due + 4;
  }
});

test("Ôn sớm hoặc lặp lại trong ngày không tăng bậc", () => {
  const schedule = scheduleAfter(scheduleAfter(undefined, "remember", 20), "remember", 21);
  for (const day of [20, 21, 22, 23]) {
    assert.deepEqual(scheduleAfter(schedule, "remember", day), schedule);
  }
  assert.equal(scheduleAfter(schedule, "remember", 24).stage, 3);
});

test("Sai thì làm lại ngay, hẹn sau thì chờ ngày mai và bắt đầu từ bậc đầu", () => {
  const previous = {stage: 6, last: 100, due: 160};
  const missed = scheduleAfter(previous, "miss", 101);
  assert.deepEqual(missed, {stage: 0, last: 101, due: 101});
  assert(validSchedule(missed));
  assert.deepEqual(scheduleAfter(missed, "remember", 101), {stage: 1, last: 101, due: 102});
  const later = scheduleAfter(previous, "later", 101);
  assert.deepEqual(later, {stage: 0, last: 101, due: 102});
  assert(validSchedule(later));
  assert.deepEqual(scheduleAfter(later, "remember", 102), {stage: 1, last: 102, due: 103});
});

test("Ôn trước nửa đêm vẫn đến hạn vào sáng đầu năm mới", () => {
  const today = dayIndex(new Date(2026, 11, 31, 23, 59));
  assert.equal(scheduleAfter(undefined, "remember", today).due, dayIndex(new Date(2027, 0, 1, 0, 1)));
});

test("Lịch bị hỏng hoặc lưu sai khoảng ngày không hợp lệ", () => {
  for (const bad of [
    null, undefined, "text", {}, [], {stage: 3, due: 7},
    {stage: -1, last: 1, due: 1}, {stage: 7, last: 10, due: 70},
    {stage: 1, last: 12, due: 11}, {stage: 1, last: 12, due: 12},
    {stage: 0, last: 12, due: 14}, {stage: 0, last: 1.1, due: 1.1},
    {stage: 0, last: Infinity, due: Infinity}, {stage: 1, last: "1", due: 2},
  ]) assert.equal(validSchedule(bad), false);
});
