import test from "node:test";
import assert from "node:assert/strict";
import { loadPyodide } from "pyodide";
import { readFile } from "node:fs/promises";

const python = await loadPyodide();
python.runPython(await readFile(new URL("../src/lib/pythonJudge.py", import.meta.url), "utf8"));
function judge(source: string, data = "", expected = "") {
  python.globals.set("_program", source);
  python.globals.set("_data", data);
  python.globals.set("_expected", expected);
  return JSON.parse(python.runPython("judge_python(_program, _data, _expected)")) as {
    passed: boolean; problem?: string; actual?: string;
  };
}

test("chấm hơn 400 bước, nhập nhanh và kiểm tra toàn bộ đầu ra dài", () => {
  const input = Array.from({length: 20000}, (_, i) => i).join(" ");
  const source = "import sys\na = []\nfor x in sys.stdin.buffer.read().split():\n    a.append(int(x))\nprint(*a)";
  assert.deepEqual(judge(source, input, input), {passed:true});
  const wrong = judge(source, input, input + "0");
  assert.equal(wrong.problem, "Sai kết quả");
  assert.equal(wrong.actual?.length, 500);
});

test("khởi tạo lại biến, luồng và ngữ cảnh __main__ giữa hai lần chấm", () => {
  const source = "import sys, __main__\nassert not hasattr(__main__, 'old')\nold = input()\nprint(old, sys.stdin.readline().strip())\nsys.exit(0)";
  assert.equal(judge(source, "15\n9", "15 9").passed, true);
  assert.equal(judge(source, "Táo\nLê", "Táo Lê").passed, true);
  assert.equal(judge("import sys\nprint(sys.gettrace() is None)", "", "True").passed, true);
});

test("phân biệt lỗi cú pháp, lỗi chạy và sai đáp án, khôi phục sau lỗi", () => {
  assert.match(judge("if True").problem!, /^Dòng 1 · SyntaxError/);
  assert.match(judge("n = 0\nprint(1//n)").problem!, /^Dòng 2 · ZeroDivisionError/);
  assert.match(judge("input()").problem!, /EOFError/);
  assert.deepEqual(judge("print(2)", "", "3"), {passed:false, problem:"Sai kết quả", actual:"2"});
  assert.equal(judge("print(3)", "", "3").passed, true);
});

test("giới hạn ghi dữ liệu văn bản và nhị phân trước khi đưa lên giao diện", () => {
  for (const source of ["print('a'*1100000)", "import sys\nsys.stdout.buffer.write(b'x'*1100000)"]) {
    assert.equal(judge(source).problem, "Vượt giới hạn đầu ra");
  }
});
