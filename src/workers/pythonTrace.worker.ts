import traceSource from "../lib/pythonTrace.py?raw";
import { version } from "pyodide/package.json";
import type { TraceResult } from "../lib/pythonTraceTypes";

let python: {
  globals: { set(name: string, value: string): void };
  runPython(source: string): unknown;
  runPythonAsync(source: string): Promise<unknown>;
} | undefined;

self.onmessage = async (event: MessageEvent<{ source: string; stdin: string }>) => {
  try {
    if (!python) {
      const indexURL = new URL(`/python-runtime/${version}/`, self.location.origin).href;
      const moduleURL = indexURL + "pyodide.mjs";
      const { loadPyodide } = await import(/* @vite-ignore */ moduleURL);
      python = await loadPyodide({ indexURL });
      // The timeline is recorded ahead of playback; keep examples from making
      // network requests before the learner reaches a displayed line.
      const noNetwork = () => { throw new Error("Bàn thử không hỗ trợ yêu cầu mạng."); };
      Object.defineProperty(self, "fetch", { value: () => Promise.reject(new Error("Bàn thử không hỗ trợ yêu cầu mạng.")), configurable: false });
      for (const name of ["XMLHttpRequest", "WebSocket", "EventSource"]) {
        if (name in self) Object.defineProperty(self, name, { value: class { constructor() { noNetwork(); } }, configurable: false });
      }
      python!.runPython(traceSource);
      self.postMessage({ type: "ready" });
    }
    python!.globals.set("_lesson_source", event.data.source);
    python!.globals.set("_lesson_input", event.data.stdin);
    const command = "trace_python(_lesson_source, stdin=_lesson_input)";
    const asyncExample = /\b(?:async|await|asyncio)\b/.test(event.data.source);
    const canSuspend = "promising" in WebAssembly && "Suspending" in WebAssembly;
    const json = (asyncExample && canSuspend ? await python!.runPythonAsync(command) : python!.runPython(command)) as string;
    self.postMessage({ type: "result", result: JSON.parse(json) as TraceResult });
  } catch {
    // Keep runtime diagnostics, which may contain source or input, in the worker.
    self.postMessage({ type: "failure" });
  }
};
