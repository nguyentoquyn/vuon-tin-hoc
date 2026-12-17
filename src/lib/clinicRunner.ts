type Test = { input: string; expected: string };
type Result = { actual: string; error?: string; ok: boolean };

// The existing judge reports the successful prefix and the first failure.
// Resume after that failure; a correct solution only starts Python once.
export async function runClinic(code: string, tests: Test[], signal: AbortSignal): Promise<Result[]> {
  const results: Result[] = [];
  while (results.length < tests.length) {
    signal.throwIfAborted();
    const remaining = tests.slice(results.length);
    const batch = await runBatch(code, remaining, signal);
    results.push(...batch);
    // A compile error repeats for every input. Avoid repeated timeouts too.
    const problem = batch.at(-1)?.error;
    if (problem && /^(Quá 5 giây|(?:Dòng \d+ · )?(?:SyntaxError|IndentationError|TabError)\b)/.test(problem)) break;
  }
  return results;
}

function runBatch(source: string, tests: Test[], signal: AbortSignal): Promise<Result[]> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL("../workers/pythonJudge.worker.ts", import.meta.url), { type: "module" });
    let timer: number;
    let current = -1;
    function stop() {
      clearTimeout(timer);
      signal.removeEventListener("abort", cancel);
      worker.terminate();
    }
    function cancel() {
      stop();
      reject(signal.reason ?? new DOMException("Đã dừng", "AbortError"));
    }
    function unavailable() {
      stop();
      reject(new Error("Không khởi động được Python. Hãy tải gói Python trong Kho ngoại tuyến khi có mạng rồi thử lại."));
    }
    function finish(passed: number, actual = "", error?: string) {
      stop();
      const batch: Result[] = tests.slice(0, passed).map(t => ({ actual: t.expected.trim(), ok: true }));
      if (passed < tests.length) batch.push({ actual, error, ok: false });
      resolve(batch);
    }
    signal.addEventListener("abort", cancel, { once: true });
    worker.onerror = worker.onmessageerror = unavailable;
    timer = window.setTimeout(unavailable, 60000);
    worker.onmessage = ({ data }) => {
      if (data?.type === "ready" && data.total === tests.length) return;
      if (data?.type === "progress" && data.index === current + 1 && data.index < tests.length) {
        current++;
        clearTimeout(timer);
        timer = window.setTimeout(() => finish(current, "", "Quá 5 giây. Kiểm tra điều kiện dừng của vòng lặp."), 5000);
      } else if (data?.type === "done" && current >= 0 &&
        (data.passed === current || (data.passed === tests.length && current + 1 === tests.length))) {
        finish(data.passed, data.actual, data.problem === "Sai kết quả" ? undefined : data.problem);
      } else unavailable();
    };
    worker.postMessage({ id: "", source, tests: tests.map(t => [t.input, t.expected]) });
  });
}
