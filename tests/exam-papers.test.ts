import assert from "node:assert/strict";
import test from "node:test";
import { examPapers } from "../src/lib/examPapers.ts";
import { practiceMissions as missions } from "../src/lib/contestBank.ts";
import { largeTests } from "../src/lib/largeTests.ts";
import { contestProblems } from "../src/lib/contestBank.ts";

test("Kho mở rộng phủ đủ bài thi mới và ba mức khó của mỗi hệ", () => {
  const assigned = new Set(examPapers.flatMap(p=>p.ids));
  for(const [id] of contestProblems) assert(assigned.has(id), id);
  for(const level of ["HSG","ICPC"]) {
    const batch=examPapers.filter(p=>p.level===level && p.difficulty);
    assert.deepEqual(new Set(batch.map(p=>p.difficulty)),new Set([1,2,3]));
    for(const paper of batch) {
      assert(paper.ids.some(id=>contestProblems.some(row=>row[0]===id)),paper.id);
    }
  }
});

test("mỗi hệ thi có đề ngắn và đề dài với mã ổn định, không lặp bài", () => {
  const papers = new Set<string>();
  const items = new Set<string>();
  for (const paper of examPapers) {
    assert.match(paper.id, /^[a-z0-9-]+$/);
    assert(!papers.has(paper.id), paper.id);
    papers.add(paper.id);
    assert(paper.name.trim());
    assert(Number.isInteger(paper.minutes) && paper.minutes > 0);
    assert(paper.ids.length >= 2);
    for (const id of paper.ids) {
      assert(!items.has(id), id);
      items.add(id);
    }
  }
  for (const level of ["HSG", "ICPC"]) {
    const choices = examPapers.filter(p => p.level === level);
    assert(choices.some(p => p.minutes <= 45));
    assert(choices.some(p => p.minutes >= 180));
  }
});

test("đề thi dùng đúng cấp độ, có ví dụ, ca mở rộng và nhiều chuyên đề", () => {
  const index = new Map(missions.map(m => [m.id, m]));
  for (const paper of examPapers) {
    const topics = new Set<string>();
    for (const id of paper.ids) {
      const task = index.get(id);
      assert(task, id);
      assert.equal(task.level, paper.level, id);
      assert(task.prompt.trim(), id);
      assert(task.tests[0]?.every(s => s.trim()), id);
      assert(largeTests(id).length, id);
      topics.add(task.topic);
    }
    assert(topics.size >= Math.min(3, paper.ids.length), paper.id);
  }
});
