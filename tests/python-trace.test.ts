import test from "node:test";
import assert from "node:assert/strict";
import { loadPyodide } from "pyodide";
import { readFile } from "node:fs/promises";
import type { TraceResult } from "../src/lib/pythonTraceTypes.ts";

const python = await loadPyodide();
python.runPython(await readFile(new URL("../src/lib/pythonTrace.py", import.meta.url), "utf8"));
function trace(source: string, maxEvents = 400): TraceResult {
  python.globals.set("_test_source", source);
  return JSON.parse(python.runPython(`trace_python(_test_source, ${maxEvents})`) as string);
}
const values = (frame: TraceResult["frames"][number]) => Object.fromEntries(frame.values.map((value) => [value.name, value.value]));

test("giới hạn bản xem trước từng biến mà vẫn giữ nguyên dữ liệu khi chạy", () => {
  const result = trace("a = [['x' * 120] * 6] * 6\nprint(len(a[0][0]))");
  const last = result.frames.at(-1)!;
  assert.equal(values(last).a.length, 256);
  assert.ok(values(last).a.endsWith("…"));
  assert.equal(last.output, "120\n");
});

test("lỗi khi tạo thông báo ngoại lệ vẫn giữ dòng lỗi và các bước đã chạy", () => {
  const result = trace("class Loi(Exception):\n    def __str__(self):\n        return 1 / 0\nx = 5\nraise Loi()");
  assert.deepEqual(result.error, { line: 5, message: "Loi" });
  assert.equal(values(result.frames.at(-1)!).x, "5");
});

test("while: các ảnh chụp giữ giá trị và kết quả in của từng dòng", () => {
  const result = trace("n = 2\nwhile n > 0:\n    print(n)\n    n -= 1\nprint('hết')");
  assert.equal(result.error, null);
  const afterFirstPrint = result.frames.find((frame) => frame.output === "2\n");
  assert.equal(values(afterFirstPrint!).n, "2");
  const afterDecrease = result.frames.find((frame) => frame.output === "2\n" && values(frame).n === "1");
  assert.ok(afterDecrease);
  assert.equal(result.frames.at(-1)!.output, "2\n1\nhết\n");
  assert.equal(values(result.frames.at(-1)!).n, "0");
  assert.equal(values(afterFirstPrint!).n, "2", "không thay đổi ảnh chụp trước đó");
});

test("break và continue: không in các phần tử bị bỏ qua", () => {
  const result = trace("for n in [1, None, 3, 8, 5]:\n    if n is None:\n        continue\n    if n > 5:\n        break\n    print(n)");
  assert.equal(result.error, null);
  assert.equal(result.frames.at(-1)!.output, "1\n3\n");
  assert.equal(values(result.frames.at(-1)!).n, "8");
});

test("list comprehension và hàm hiển thị biến tạm đúng phạm vi", () => {
  const comp = trace("a = [n*n for n in range(1, 5)]\nprint(a)");
  assert.deepEqual(comp.frames.filter((frame) => frame.scope === "Biểu thức tạo dãy").map((frame) => values(frame).n), ["1", "2", "3", "4"]);
  assert.equal(values(comp.frames.at(-1)!).a, "[1, 4, 9, 16]");
  assert.equal(values(comp.frames.at(-1)!).n, undefined);
  const fn = trace("def f(x):\n    y = x + 1\n    return y\nz = f(4)");
  assert.ok(fn.frames.some((frame) => frame.scope === "f()" && values(frame).x === "4" && values(frame).y === "5"));
  assert.equal(values(fn.frames.at(-1)!).z, "5");
});

test("giới hạn, lỗi Python và input không làm mất các bước trước", () => {
  const infinite = trace("n=0\nwhile True:\n    n+=1", 10);
  assert.equal(infinite.truncated, true);
  assert.equal(infinite.frames.length, 11);
  assert.ok(Number(values(infinite.frames.at(-1)!).n) > 0);
  const error = trace("x=1\ny=x//0");
  assert.equal(error.error?.line, 2);
  assert.match(error.error?.message ?? "", /ZeroDivisionError/);
  assert.equal(values(error.frames.at(-1)!).x, "1");
  assert.match(trace("n = input()\nwhile n:\n    break").error?.message ?? "", /thêm dữ liệu cho input/);
  assert.ok(trace("while:").error);
});

test("ảnh chụp danh sách không đổi sau khi danh sách tiếp tục sửa", () => {
  const result = trace("a=[]\nfor i in range(3):\n    a.append(i)");
  assert.ok(result.frames.some((frame) => values(frame).a === "[0]"));
  assert.equal(values(result.frames.at(-1)!).a, "[0, 1, 2]");
});


test("mô phỏng ca sai với sys.stdin và luồng nhị phân", () => {
  python.globals.set("_test_input", "1\n2");
  for (const code of ["import sys\nprint(input(),sys.stdin.readline())","import sys\nprint(*map(int,sys.stdin.buffer.read().split()))"]) {
    python.globals.set("_test_source",code);
    const result = JSON.parse(python.runPython("trace_python(_test_source, stdin=_test_input)") as string) as TraceResult;
    assert.equal(result.error,null);
    assert.equal(result.frames.at(-1)!.output,"1 2\n");
  }
});

test("có thể cung cấp dữ liệu input và phát hiện hàm chưa được gọi", () => {
  python.globals.set("_test_source", "n = int(input('Số: '))\nwhile n > 0:\n    n -= 1\nprint(n)");
  python.globals.set("_test_input", "2");
  const result = JSON.parse(python.runPython("trace_python(_test_source, stdin=_test_input)") as string) as TraceResult;
  assert.equal(result.error, null);
  assert.equal(result.frames.at(-1)!.output, "Số: 0\n");
  assert.equal(trace("def f(n):\n    while n > 0:\n        n -= 1").loopNotVisited, true);
});


test("ví dụ asyncio giữ được các bước và kết quả trên trình chạy có hỗ trợ", async () => {
  if (!("promising" in WebAssembly && "Suspending" in WebAssembly)) return;
  python.globals.set("_test_source", "import asyncio\nasync def main():\n    for n in range(2):\n        await asyncio.sleep(0.001)\n        print(n)\nasyncio.run(main())");
  const result = JSON.parse(await python.runPythonAsync("trace_python(_test_source)") as string) as TraceResult;
  assert.equal(result.error, null);
  assert.equal(result.frames.at(-1)!.output, "0\n1\n");
  assert.ok(result.frames.some((frame) => frame.scope === "main()" && values(frame).n === "1"));
});


test("danh sách dài hiển thị các phần tử mới và độ dài khi thay đổi", () => {
  const result = trace("a = []\nfor i in range(9):\n    a.append(i)");
  assert.match(values(result.frames.at(-1)!).a, /7, 8\].*9 phần tử/);
  assert.ok(result.frames.some((frame) => /5, 6\].*7 phần tử/.test(values(frame).a ?? "")));
});
