import test from "node:test";
import assert from "node:assert/strict";
import {examScore, type Attempt} from "../src/lib/examScore.ts";

function run(id: string, seconds: number, passed: number, total = 4): Attempt {
  return {id, seconds, passed, total};
}

test("HSG chọn tỉ lệ tốt nhất từng bài và tính cả bài chưa nộp", () => {
  const best = run("a", 20, 3);
  const result = examScore("HSG", ["a","b","c"], [
    run("a", 10, 1), best, run("a", 30, 4, 8), run("b", 90, 4), run("other", 5, 4)
  ]);
  assert.equal(result.points, 58.33);
  assert.equal(result.solved, 1);
  assert.equal(result.penalty, 0);
  assert.equal(result.rows[0].best, best);
  assert.deepEqual(result.rows.map(r=>[r.id,r.points,r.tries]), [["a",25,3],["b",33.33,1],["c",0,0]]);
});

test("HSG làm tròn tổng điểm sau khi cộng", () => {
  const ids = ["a","b","c"];
  assert.equal(examScore("HSG", ids, ids.map(id=>run(id,59,4))).points,100);
});

test("ICPC tính phút tại lần đúng đầu tiên, chỉ cộng phạt lượt sai trước đó của bài đã giải", () => {
  const first = run("a", 179, 4);
  const attempts = Object.freeze([
    run("b", 80, 3), run("a", 190, 2), run("a", 230, 4), run("a", 60, 3),
    run("c", 180, 4), first, run("a", 40, 0)
  ]);
  const result = examScore("ICPC", ["a","b","c"], attempts);
  assert.equal(result.points, 2);
  assert.equal(result.solved, 2);
  assert.equal(result.penalty, 2 + 2 * 20 + 3);
  assert.equal(result.rows[0].best, first);
  assert.deepEqual(result.rows.map(r=>r.points), [1,0,1]);
});

test("ICPC không phạt lỗi cú pháp Python", () => {
  const result = examScore("ICPC", ["a"], [
    {...run("a",9,0),problem:"Dòng 2 · IndentationError: unexpected indent"},
    {...run("a",11,0),problem:"Dòng 1 · SyntaxError: invalid syntax"},
    {...run("a",21,0),problem:"ZeroDivisionError"},
    run("a",61,4)
  ]);
  assert.equal(result.penalty,21);
});

test("ICPC giữ thứ tự nộp trong cùng một giây", () => {
  const result = examScore("ICPC", ["a"], [run("a",59,3),run("a",59,4),run("a",59,1)]);
  assert.equal(result.penalty,20);
});

test("Bỏ qua dữ liệu lưu không hợp lệ, điểm đề trống bằng 0", () => {
  const invalid = [run("a",-1,4),run("a",0,0,0),run("a",2,5),run("a",3,2.5),run("a",NaN,4)];
  const result = examScore("HSG", ["a"], invalid);
  assert.equal(result.points,0);
  assert.equal(result.rows[0].tries,0);
  assert.deepEqual(examScore("HSG", [], []),{points:0,solved:0,penalty:0,rows:[]});
});
