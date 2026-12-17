import { largeTests } from "../lib/largeTests";
import judgeSource from "../lib/pythonJudge.py?raw";
import { version } from "pyodide/package.json";
import type { PyodideInterface } from "pyodide";

type Submission = { all?: boolean; id: string; source: string; tests: [string, string][] };
type Verdict = { passed: boolean; problem?: string; actual?: string };



// One disposable worker per submission. The page terminates it on timeout,
// including when the interpreter is stuck in synchronous learner code.
self.onmessage = async ({ data }: MessageEvent<Submission>) => {
  self.onmessage = null;
  const send = self.postMessage.bind(self);
  try {
    const indexURL = new URL(`/python-runtime/${version}/`, self.location.origin).href;
    const moduleURL = indexURL + "pyodide.mjs";
    const { loadPyodide } = await import(/* @vite-ignore */ moduleURL);
    const python: PyodideInterface = await loadPyodide({ indexURL });
    function unavailable() { throw new Error("Bộ chấm chỉ hỗ trợ nhập và xuất tại máy."); }
    for (const name of ["fetch", "XMLHttpRequest", "WebSocket", "EventSource", "postMessage"]) {
      if (name in self) Object.defineProperty(self, name, { value: unavailable, configurable: false });
    }
    python.runPython(judgeSource);
    python.globals.set("_program", data.source);
    const baseCount = data.tests.length;
    data.tests.push(...largeTests(data.id));
    send({ type: "ready", total: data.tests.length });
    const start = performance.now();
    const elapsed = () => Math.round(performance.now() - start);
    let passed = 0;
    let problem: string | undefined;
    for (const [index, [input, expected]] of data.tests.entries()) {
      send({ type: "progress", index });
      python.globals.set("_data", input);
      python.globals.set("_expected", expected);
      const result: Verdict = JSON.parse(python.runPython("judge_python(_program, _data, _expected)"));
      // Exceptions and learner output can both echo private input.
      if (!result.passed && index >= baseCount) {
        result.problem = result.problem === "Sai kết quả" ? "Sai kết quả" : "Lỗi khi chạy";
        delete result.actual;
      }
      if (result.passed) passed++;
      else if (data.all) problem ??= result.problem || "Sai kết quả";
      else {
        send({ type: "done", passed: index,
          problem: result.problem, actual: result.actual, elapsedMs: elapsed() });
        return;
      }
    }
    send({ type: "done", passed, problem, elapsedMs: elapsed() });
  } catch {
    send({ type: "error" });
  }
};
