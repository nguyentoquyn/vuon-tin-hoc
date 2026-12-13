import test from "node:test";
import assert from "node:assert/strict";
import { compilePythonExpression, readInitialValues } from "../src/lib/pythonArithmetic.ts";

test("phép tính theo độ ưu tiên Python và chia nguyên âm", () => {
  const run = (text: string) => compilePythonExpression(text, ["so", "tong"])({ so: -3n, tong: 10n });
  assert.equal(run("tong + so * 2"), 4n);
  assert.equal(run("(tong + so) * 2"), 14n);
  assert.equal(run("so // 2"), -2n);
  assert.equal(run("so % 2"), 1n);
  assert.equal(run("3 % -2"), -1n);
  assert.equal(run("-2 ** 2"), -4n);
  assert.equal(run("2 ** 3 ** 2"), 512n);
  assert.equal(run("9007199254740993 + 1"), 9007199254740994n);
});
test("báo lỗi phép tính và giới hạn kết quả", () => {
  for (const text of ["unknown", "so()", "so / 2", "so +", "01", "so.__class__"]) {
    assert.throws(() => compilePythonExpression(text, ["so"]));
  }
  for (const text of ["1 // 0", "1 % 0", "2 ** -1", "2 ** 90000"]) {
    assert.throws(() => compilePythonExpression(text, [])({}));
  }
});
test("giá trị khởi tạo giữ được số nguyên và danh sách", () => {
  assert.deepEqual(readInitialValues("-10", false), [-10n]);
  assert.deepEqual(readInitialValues("[1, -2, 3]", true), [1n, -2n, 3n]);
  assert.deepEqual(readInitialValues("[]", true), []);
  assert.throws(() => readInitialValues("1.5", false));
  assert.throws(() => readInitialValues("[foo]", true));
});
