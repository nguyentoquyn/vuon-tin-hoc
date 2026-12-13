import test from "node:test";
import assert from "node:assert/strict";
import {
  defaults,
  simulate,
  modes,
  type Mode,
  type Config,
} from "../src/lib/lab.ts";

function result(mode: Mode, patch: Partial<Config> = {}) {
  return simulate(mode, { ...defaults, ...patch }).frames.at(-1)?.output;
}
test("Các bước khớp mã và truy vết có thể phát lại", () => {
  for (const mode of Object.keys(modes) as Mode[]) {
    const run = simulate(mode, defaults);
    assert.deepEqual(run, simulate(mode, defaults));
    assert.ok(run.frames.length <= 2000);
    for (const frame of run.frames)
      for (const lines of run.code)
        if (lines.length && frame.line !== null)
          assert.ok(frame.line >= 1 && frame.line <= lines.length);
  }
});
test("Tìm kiếm dùng cùng dãy và đếm lượt đọc", () => {
  for (const mode of ["linear", "binary"] as const) {
    assert.equal(result(mode), 4);
    assert.equal(
      simulate(mode, defaults).frames.filter((f) => f.work).length,
      mode === "linear" ? 5 : 3,
    );
    assert.equal(result(mode, { array: "" }), -1);
    assert.equal(result(mode, { array: "-4,-2,-2", target: "-2" }), 1);
  }
  assert.throws(() => result("binary", { array: "3,2" }));
  assert.throws(() => result("linear", { array: "1," }));
  assert.throws(() => result("linear", { array: Array(65).fill(1).join(",") }));
});
test("Đường biên, đổi thứ tự, điều kiện và khoảng lặp", () => {
  assert.equal(result("grid", { moves: "FFFF" }), "Dừng ở biên");
  assert.equal(result("grid", { moves: "PF" }), "(3, 3)");
  assert.equal(result("points", { reverse: "1" }), 7);
  assert.equal(result("score", { op: ">" }), "Thử lại");
  assert.equal(result("quiz"), "Chính xác!");
  assert.equal(result("sum", { from: "5", stop: "0", step: "-2" }), 9);
  assert.equal(result("sum", { stop: "1" }), 0);
  assert.throws(() => result("sum", { step: "0" }));
  assert.throws(() => result("sum", { stop: "102" }));
  assert.equal(result("draw"), "Đã khép kín");
  assert.equal(result("draw", { turns: "3" }), "Chưa khép kín");
});
