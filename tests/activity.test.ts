import assert from "node:assert/strict";
import test from "node:test";
import {
  createBranchTrace,
  createLoopTrace,
  createSearchTrace,
  createSequenceTrace,
  SEARCH_DATASETS,
  type SearchMethod,
  type SearchTrace,
} from "../src/lib/activity.ts";
import {
  initialPredictionRun,
  PREDICTION_ROUNDS,
  updatePredictionRun,
  type PredictionRun,
} from "../src/lib/activityGames.ts";

const methods: readonly SearchMethod[] = ["linear", "binary"];

function inspected(trace: SearchTrace) {
  return trace.frames.filter(({ search }) => search.phase === "inspect").map(({ search }) => search.current);
}

test("hai cách tìm xét đúng thứ tự ô trên dãy thí điểm", () => {
  const values = SEARCH_DATASETS.sorted;
  const linear = createSearchTrace(values, 25, "linear");
  const binary = createSearchTrace(values, 25, "binary");
  assert.deepEqual(inspected(linear), [0, 1, 2, 3, 4]);
  assert.deepEqual(inspected(binary), [3, 5, 4]);
  for (const trace of [linear, binary]) {
    const result = trace.frames.at(-1)!;
    assert.equal(result.output, 4);
    assert.equal(result.search.found, 4);
    assert.equal(result.search.phase, "found");
    assert.deepEqual(result.search.checked, inspected(trace));
    assert.ok(trace.frames.every(({ line }) => line === null || (line >= 1 && line <= trace.code.length)));
  }
});

test("biên mới của tìm kiếm nhị phân quyết định ô xét tiếp theo", () => {
  const { frames } = createSearchTrace(SEARCH_DATASETS.sorted, 25, "binary");
  const firstNarrowing = frames.findIndex(({ search }) => search.phase === "narrow");
  const { low, high, checked, current } = frames[firstNarrowing].search;
  assert.deepEqual([low, high, current], [4, 7, null]);
  assert.deepEqual(checked, [3]);
  assert.equal(frames[firstNarrowing + 1].search.phase, "inspect");
  assert.equal(frames[firstNarrowing + 1].search.current, 5);
  assert.equal(frames[firstNarrowing - 1].line, 7);
});

test("tìm thấy ở hai đầu và trả -1 khi mục tiêu vắng mặt", () => {
  const values = SEARCH_DATASETS.sorted;
  for (const method of methods) {
    for (const index of [0, values.length - 1]) {
      const result = createSearchTrace(values, values[index], method).frames.at(-1)!;
      assert.equal(result.output, index);
      assert.equal(result.search.found, index);
    }
    const missing = createSearchTrace(values, 20, method);
    const result = missing.frames.at(-1)!;
    assert.deepEqual(inspected(missing), method === "linear" ? [0, 1, 2, 3, 4, 5, 6, 7] : [3, 5, 4]);
    assert.equal(result.output, -1);
    assert.equal(result.search.found, null);
    assert.equal(result.search.current, null);
    assert.equal(result.search.phase, "not-found");
    assert.ok(result.search.low > result.search.high);
  }
});

test("dãy rỗng kết thúc với -1 và không xét ô nào", () => {
  for (const method of methods) {
    const trace = createSearchTrace(SEARCH_DATASETS.empty, 25, method);
    assert.equal(trace.frames[0].search.phase, "ready");
    assert.deepEqual(inspected(trace), []);
    assert.equal(trace.frames.at(-1)?.output, -1);
    assert.deepEqual(trace.frames.at(-1)?.search.checked, []);
  }
});

test("dãy xáo trộn dùng được với tuần tự và chặn nhị phân", () => {
  const values = SEARCH_DATASETS.unsorted;
  const linear = createSearchTrace(values, 25, "linear");
  assert.equal(linear.frames.at(-1)?.output, 6);
  assert.deepEqual(inspected(linear), [0, 1, 2, 3, 4, 5, 6]);
  const binary = createSearchTrace(values, 25, "binary");
  assert.equal(binary.frames.length, 1);
  assert.equal(binary.frames[0].search.phase, "blocked");
  assert.equal(binary.frames[0].line, null);
  assert.equal(binary.frames[0].output, undefined);
});

test("mục tiêu không hợp lệ đưa mô phỏng về trạng thái chờ", () => {
  for (const target of [null, 1.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1]) {
    const trace = createSearchTrace(SEARCH_DATASETS.sorted, target, "linear");
    assert.equal(trace.frames.length, 1);
    assert.equal(trace.frames[0].search.phase, "blocked");
    assert.equal(trace.frames[0].search.target, null);
    assert.equal(trace.frames[0].output, undefined);
  }
  assert.equal(createSearchTrace([3, NaN], 3, "binary").frames[0].search.phase, "blocked");
});

test("cùng đầu vào cho cùng trace và ảnh chụp bước không đổi theo dãy nguồn", () => {
  const values = [3, 7, 7, 12];
  const trace = createSearchTrace(values, 7, "binary");
  assert.deepEqual(trace, createSearchTrace(values, 7, "binary"));
  assert.equal(trace.frames.at(-1)?.output, 1);
  values[1] = -100;
  assert.deepEqual(trace.frames[0].search.values, [3, 7, 7, 12]);
  assert.deepEqual(trace.frames[0].search.checked, []);
  assert.deepEqual(trace.frames.at(-1)?.search.checked, [1]);
});

test("các trace tuần tự thực hiện lệnh, rẽ nhánh và lặp giữ kết quả", () => {
  assert.equal(createSequenceTrace().frames.at(-1)?.output, 10);
  assert.equal(createBranchTrace(4).frames.at(-1)?.output, "Thử lại");
  assert.equal(createBranchTrace(5).frames.at(-1)?.output, "Đạt");
  assert.equal(createLoopTrace(0).frames.at(-1)?.output, 0);
  assert.equal(createLoopTrace(4).frames.at(-1)?.output, 10);
});

test("đổi thứ tự lệnh cập nhật mã và điểm theo từng dòng", () => {
  const trace = createSequenceTrace("multiply-first");
  assert.deepEqual(trace.code.slice(1, 3), ["diem = diem * 2", "diem = diem + 3"]);
  assert.deepEqual(trace.frames.slice(1).map((frame) => frame.variables.diem), [2, 4, 7, 7]);
  assert.equal(trace.frames.at(-1)?.output, 7);
});

test("sơ đồ rẽ nhánh và vòng lặp bám theo bước đã thực thi", () => {
  for (const [score, branch] of [[4, "else"], [5, "if"]] as const) {
    const trace = createBranchTrace(score);
    assert.ok(trace.frames.slice(0, 2).every((frame) => frame.branch === undefined));
    assert.ok(trace.frames.slice(2).every((frame) => frame.branch === branch));
  }
  const trace = createLoopTrace(4);
  const counts = trace.frames.map(({ completedLoops }) => completedLoops ?? 0);
  assert.deepEqual(counts, [0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 4]);
  assert.equal(createLoopTrace(0).frames.at(-1)?.completedLoops, 0);
});

test("câu dự đoán lấy trạng thái, ô tiếp theo và kết quả từ trace tìm kiếm", () => {
  const answers = PREDICTION_ROUNDS.map(({ answer }) => answer);
  assert.deepEqual(answers, [2, 5, 1, 4]);
  for (const { before, probe, after, answer } of PREDICTION_ROUNDS) {
    assert.equal(probe.search.phase, "inspect");
    assert.equal(probe.search.current, answer);
    assert.deepEqual(before.search.checked, probe.search.checked);
    assert.deepEqual(after.search.checked, [...before.search.checked, answer]);
    assert.ok(answer >= before.search.low && answer <= before.search.high);
  }
  assert.equal(PREDICTION_ROUNDS.at(-1)?.after.output, -1);
});

test("khóa lựa chọn sau lượt đoán và không cộng điểm khi chọn sai", () => {
  const playing = updatePredictionRun(initialPredictionRun, { type: "start" });
  assert.deepEqual(playing, { stage: "playing", index: 0, score: 0 });
  assert.equal(updatePredictionRun(playing, { type: "advance", round: 0 }), playing);
  assert.equal(updatePredictionRun(playing, { type: "select", round: 0, index: 8 }), playing);
  const correct = updatePredictionRun(playing, { type: "select", round: 0, index: 2 });
  assert.deepEqual(correct, { stage: "feedback", index: 0, score: 1, selected: 2 });
  assert.equal(updatePredictionRun(correct, { type: "select", round: 0, index: 2 }), correct);
  const wrong = updatePredictionRun(playing, { type: "select", round: 0, index: 0 });
  assert.deepEqual(wrong, { stage: "feedback", index: 0, score: 0, selected: 0 });
  assert.equal(updatePredictionRun(wrong, { type: "select", round: 0, index: 2 }), wrong);
});

test("đến câu cuối, giữ điểm khi nhấn lặp và chơi lại từ đầu", () => {
  let run: PredictionRun = updatePredictionRun(initialPredictionRun, { type: "start" });
  for (const [round, puzzle] of PREDICTION_ROUNDS.entries()) {
    run = updatePredictionRun(run, { type: "select", round, index: puzzle.answer });
    run = updatePredictionRun(run, { type: "advance", round });
    assert.equal(updatePredictionRun(run, { type: "advance", round }), run);
    assert.equal(updatePredictionRun(run, { type: "select", round, index: puzzle.answer }), run);
  }
  assert.deepEqual(run, { stage: "finished", score: PREDICTION_ROUNDS.length });
  const reset = updatePredictionRun(run, { type: "replay" });
  assert.deepEqual(reset, { stage: "ready" });
  assert.deepEqual(updatePredictionRun(reset, { type: "start" }), { stage: "playing", index: 0, score: 0 });
});
