import "../styles/python-lab.css";
import { compilePythonExpression, readInitialValues } from "../lib/pythonArithmetic.ts";
import { useEffect, useEffectEvent, useId, useRef, useState, type CSSProperties } from "react";

type IntegerRange = { start: bigint; stop: bigint; stride: bigint };

function readRange(source: string): IntegerRange | string {
  const args = source.trim().replace(/,$/, "").split(",").map((arg) => arg.trim());
  if (args.length > 3 || args.some((arg) => !/^[+-]?(?:0+|[1-9][0-9]*)$/.test(arg))) {
    return "Nhập 1–3 số nguyên, cách nhau bằng dấu phẩy.";
  }
  const [first, second, stride = 1n] = args.map((arg) => BigInt(arg));
  if (stride === 0n) return "Bước nhảy phải khác 0.";
  return second === undefined ? { start: 0n, stop: first, stride } : { start: first, stop: second, stride };
}

function RangeStrip({ range, count, iterations, label, changing }: { range: IntegerRange; count: bigint; iterations: bigint; label?: string; changing: boolean }) {
  const visible = 5n;
  const active = iterations - 1n;
  const lastWindow = count > visible ? count - visible : 0n;
  const windowNearActive = active > 2n ? active - 2n : 0n;
  const first = windowNearActive < lastWindow ? windowNearActive : lastWindow;
  const length = count < visible ? count : visible;
  const indices = Array.from({ length: Number(length) }, (_, index) => first + BigInt(index));

  return <div className="python-range" data-range-changing={changing || undefined}>
    <div className="range-sequence">
      {label && <code className="range-name">{label}</code>}
      {count === 0n ? <span>Dãy rỗng</span> : <>
        <span className="range-stride">Bước <code>{range.stride > 0n ? "+" + range.stride : "−" + -range.stride}</code></span>
        <ol className="range-values" role="list" aria-label="Các giá trị theo thứ tự chạy">
          {first > 0n && <li className="range-gap" aria-label="Còn số trước đó">…</li>}
          {indices.map((index) => <li key={String(index)} className="range-value"
            aria-current={index === active ? "step" : undefined} data-passed={index < active || undefined}>
            {String(range.start + index * range.stride)}
          </li>)}
          {first + length < count && <li className="range-gap" aria-label="Còn số sau đó">…</li>}
        </ol>
      </>}
    </div>
    <div className="range-stop">Mốc dừng <code>{range.stop.toString()}</code> <span>(không lấy)</span></div>
  </div>;
}

type TraceFrame = {
  result: bigint[];
  calculation: string;
  bindings: string;
  rangeValues: bigint[];
  reversed?: boolean;
};
// Keep long lists readable by showing the same final six items in the output and history.
function listAt(initialValues: bigint[], frames: TraceFrame[], turn: number, pending?: TraceFrame) {
  const recent = initialValues.slice(-6).concat(
    frames.slice(Math.max(0, turn - 6), turn).map(({ result }) => result[0]),
  );
  if (turn > frames.length && pending) recent.push(pending.result[0]);
  return "[" + recent.slice(-6).join(", ") + "]" + (initialValues.length + turn > 6 ? " · 6 phần tử cuối" : "");
}

type Playback = {
  direction: "forward" | "back";
  phase: number;
  frame: TraceFrame;
  target: number;
  paused?: boolean;
};

type Pins = { turns: number[]; comparison: number[] };

const speedOptions = { "0.5": 580, "1": 290, "1.5": 195 };
type Speed = keyof typeof speedOptions;
const inputSize = (value: string) => Math.max(4, Math.min(32, value.length + 1));

export type PythonPreviewProps = {
  initialRange?: string;
  variable?: string;
  accumulator?: string;
  initialTotal?: string;
  outputOnly?: boolean;
  squaresList?: string;
  nested?: { initialRange: string; variable: string };
  compactHistory?: boolean;
};

export function PythonPreview({ initialRange = "1, 4", variable = "so", accumulator = "tong", initialTotal = "0", outputOnly = false, nested, squaresList, compactHistory = false }: PythonPreviewProps = {}) {
  const noteId = useId();
  const [source, setSource] = useState(initialRange);
  const [innerSource, setInnerSource] = useState(nested?.initialRange ?? "1, 4");
  const [initial, setInitial] = useState(squaresList ? "[]" : initialTotal);
  const [operation, setOperation] = useState("+=");
  const [body, setBody] = useState(nested ? variable + ", " + nested.variable : squaresList ? variable + " * " + variable : variable);
  const [frames, setFrames] = useState<TraceFrame[]>([]);
  const [cursor, setCursor] = useState(0);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [{ turns: pinnedTurns, comparison }, setPins] = useState<Pins>({ turns: [], comparison: [] });
  const [playback, setPlayback] = useState<Playback | null>(null);
  const [lastFrame, setLastFrame] = useState<TraceFrame>();
  const [reduced, setReduced] = useState(false);
  const [autoRunning, setAutoRunning] = useState(false);
  const [speed, setSpeed] = useState<Speed>("1");
  const beat = speedOptions[speed];
  const moving = useRef(false);
  const [runtimeError, setRuntimeError] = useState<string>();
  const rangeCursor = playback?.direction === "forward" ? playback.target
    : playback?.direction === "back" && playback.phase < 2 ? playback.target + 1 : playback?.target ?? cursor;
  const resultCursor = playback && (playback.direction === "back" || playback.phase === 2) ? playback.target : cursor;
  const resultFrame = playback?.direction === "forward" && playback.phase === 2
    ? playback.frame : frames[resultCursor - 1];
  const iterations = BigInt(rangeCursor);
  function jumpTo(turn: number) {
    moving.current = false;
    setAutoRunning(false);
    setPlayback(null);
    setRuntimeError(undefined);
    setCursor(turn);
    setLastFrame(frames[turn - 1]);
  }

  function reset() {
    jumpTo(0);
    setFrames([]);
    setPins({ turns: [], comparison: [] });
  }

  function togglePin(turn: number) {
    setPins(({ turns, comparison }) => {
      const nextTurns = turns.includes(turn)
        ? turns.filter((saved) => saved !== turn)
        : [...turns, turn].sort((left, right) => left - right);
      const kept = comparison.filter((saved) => nextTurns.includes(saved));
      const available = nextTurns.filter((saved) => !kept.includes(saved));
      return { turns: nextTurns, comparison: [...kept, ...available].slice(0, 2) };
    });
  }

  function selectComparison(side: number, turn: number) {
    setPins((pins) => {
      const pair = [...pins.comparison];
      const other = 1 - side;
      if (pair[other] === turn) pair[other] = pair[side];
      pair[side] = turn;
      return { ...pins, comparison: pair };
    });
  }

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!autoRunning) return;
    function pauseWhenHidden() {
      if (!document.hidden) return;
      setAutoRunning(false);
      setPlayback((current) => current ? { ...current, paused: true } : current);
    }
    document.addEventListener("visibilitychange", pauseWhenHidden);
    pauseWhenHidden();
    return () => document.removeEventListener("visibilitychange", pauseWhenHidden);
  }, [autoRunning]);

  useEffect(() => {
    if (!playback || playback.paused) return;
    const timer = window.setTimeout(() => {
      if (playback.phase < 2) {
        setPlayback({ ...playback, phase: playback.phase + 1 });
      } else {
        settleStep(playback.direction, playback.frame, playback.target);
        setPlayback(null);
        moving.current = false;
      }
    }, beat);
    return () => window.clearTimeout(timer);
  }, [playback, beat]);

  function settleStep(direction: Playback["direction"], frame: TraceFrame, target: number) {
    if (direction === "forward") {
      setFrames((saved) => target > saved.length ? [...saved, frame] : saved);
    }
    setCursor(target);
    setLastFrame({ ...frame, reversed: direction === "back" });
  }

  function startPlayback(direction: Playback["direction"], frame: TraceFrame, target: number, automatic = false, phase = 0) {
    if (!automatic && (reduced || matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      moving.current = false;
      setPlayback(null);
      settleStep(direction, frame, target);
      setRuntimeError(undefined);
      return;
    }
    moving.current = true;
    setPlayback({ direction, phase, frame, target });
    setRuntimeError(undefined);
  }
  let initialError: string | undefined;
  let bodyError: string | undefined;
  let initialValues: bigint[] = [];
  let evaluate: ReturnType<typeof compilePythonExpression>[] = [];
  try {
    if (!outputOnly && !nested) initialValues = readInitialValues(initial, Boolean(squaresList));
  } catch (failure) {
    initialError = (failure as Error).message;
  }
  try {
    const names = [variable, ...(!outputOnly && !nested && !squaresList ? [accumulator] : []), ...(nested ? [nested.variable] : [])];
    const expressions = nested || outputOnly ? body.split(",") : [body];
    evaluate = expressions.map((part) => compilePythonExpression(part, names));
  } catch (failure) {
    bodyError = (failure as Error).message;
  }
  const range = readRange(source);
  const innerRange = nested ? readRange(innerSource) : null;
  const rangeError = typeof range === "string" ? range : undefined;
  const innerRangeError = typeof innerRange === "string" ? innerRange : undefined;
  const calculationError = bodyError ?? runtimeError;
  const error = initialError ?? bodyError ?? rangeError ?? innerRangeError ?? runtimeError;
  const bounds = typeof range === "string" ? null : range;
  const distance = bounds ? (bounds.stop - bounds.start) * (bounds.stride > 0n ? 1n : -1n) : 0n;
  const strideSize = bounds && bounds.stride < 0n ? -bounds.stride : bounds?.stride ?? 1n;
  const outerCount = distance > 0n ? (distance - 1n) / strideSize + 1n : 0n;
  const innerBounds = innerRange && typeof innerRange !== "string" ? innerRange : null;
  const innerDistance = innerBounds ? (innerBounds.stop - innerBounds.start) * (innerBounds.stride > 0n ? 1n : -1n) : 0n;
  const innerStride = innerBounds && innerBounds.stride < 0n ? -innerBounds.stride : innerBounds?.stride ?? 1n;
  const innerCount = innerDistance > 0n ? (innerDistance - 1n) / innerStride + 1n : 0n;
  const count = error ? 0n : nested ? outerCount * innerCount : outerCount;
  const outerIterations = nested && innerCount > 0n && iterations > 0n ? (iterations - 1n) / innerCount + 1n : iterations;
  const innerIterations = innerCount > 0n && iterations > 0n ? (iterations - 1n) % innerCount + 1n : 0n;
  const outerChanging = !nested || !playback || innerCount > 0n && (
    playback.direction === "forward"
      ? (BigInt(playback.target) - 1n) % innerCount === 0n
      : BigInt(playback.target) % innerCount === 0n
  );
  const current = bounds && outerIterations > 0n ? bounds.start + (outerIterations - 1n) * bounds.stride : null;
  const innerCurrent = innerBounds && innerIterations > 0n ? innerBounds.start + (innerIterations - 1n) * innerBounds.stride : null;
  const total = resultFrame?.result[0] ?? initialValues[0];
  const finished = bounds !== null && iterations >= count;
  const atStart = cursor === 0;
  const canReset = !atStart || Boolean(playback) || autoRunning;
  const phase = playback ? playback.direction === "forward" ? playback.phase : 2 - playback.phase : undefined;
  const visibleFrame = playback?.frame ?? lastFrame;
  const paused = Boolean(playback?.paused);
  const canAutoStart = !error && playback?.direction !== "back" && (!finished || Boolean(playback));
  const canSeek = frames.length > 0 && !autoRunning && (!playback || paused);
  const canRewind = !autoRunning && (paused || !playback && !atStart);
  const canStep = !autoRunning && !error && (paused || !finished && !playback);
  const phaseLabel = playback?.direction === "back" ? "Đang lùi một lượt"
    : phase === undefined ? undefined : ["Lấy số từ range()", "Thay số vào phép tính", "Cập nhật kết quả"][phase];

  function stepForward(automatic = false) {
    if (moving.current || error || finished || !bounds) return;
    const nextFrame = frames[cursor];
    if (nextFrame) {
      startPlayback("forward", nextFrame, cursor + 1, automatic);
      return;
    }
    const outerIndex = nested && innerCount > 0n ? iterations / innerCount : iterations;
    const values: Record<string, bigint> = { [variable]: bounds.start + outerIndex * bounds.stride };
    if (nested && innerBounds && innerCount > 0n) values[nested.variable] = innerBounds.start + iterations % innerCount * innerBounds.stride;
    if (!nested && !outputOnly && !squaresList) values[accumulator] = total;
    try {
      let result = evaluate.map((expression) => expression(values));
      if (!nested && !outputOnly && !squaresList && operation !== "=") {
        const combine = compilePythonExpression("a " + operation.slice(0, -1) + " b", ["a", "b"]);
        result = [combine({ a: total, b: result[0] })];
      }
      const substituted = body.replace(/[A-Za-z_]\w*/g, (name) => {
        const value = values[name];
        return value < 0n ? "(" + value + ")" : String(value);
      });
      const calculation = !nested && !outputOnly && !squaresList && operation !== "="
        ? total + " " + operation.slice(0, -1) + " (" + substituted + ")"
        : substituted;
      const rangeNames = nested ? [variable, nested.variable] : [variable];
      const rangeValues = rangeNames.map((name) => values[name]);
      const bindings = rangeNames.map((name, index) => name + " = " + rangeValues[index]).join(" · ");
      const frame = { result, calculation, bindings, rangeValues };
      startPlayback("forward", frame, cursor + 1, automatic);
    } catch (failure) {
      setAutoRunning(false);
      setRuntimeError((failure as Error).message);
    }
  }

  const advanceAutomatically = useEffectEvent(() => stepForward(true));

  useEffect(() => {
    if (!autoRunning || playback) return;
    if (finished || error) {
      setAutoRunning(false);
      return;
    }
    const timer = window.setTimeout(advanceAutomatically, Math.round(beat / 2));
    return () => window.clearTimeout(timer);
  }, [autoRunning, playback, finished, error, beat]);

  function toggleAuto() {
    if (autoRunning) {
      setAutoRunning(false);
      if (playback) setPlayback({ ...playback, paused: true });
      return;
    }
    if (!canAutoStart) return;
    setAutoRunning(true);
    if (playback?.paused) setPlayback({ ...playback, paused: false });
    else if (!playback) stepForward(true);
  }

  function stepBack() {
    if (!canRewind) return;
    if (playback?.paused) {
      startPlayback("back", playback.frame, cursor, false, 2 - playback.phase);
      return;
    }
    startPlayback("back", frames[cursor - 1], cursor - 1);
  }

  function codeInput(value: string, label: string, update: (value: string) => void, className: string, fieldError?: string) {
    return <input className={"python-edit " + className} aria-label={label}
      aria-invalid={Boolean(fieldError)} aria-describedby={fieldError && fieldError !== error ? noteId + "-" + className : noteId} spellCheck={false} autoCorrect="off" autoCapitalize="none"
      autoComplete="off" size={inputSize(value)} maxLength={100} value={value} onChange={(event) => { update(event.currentTarget.value); reset(); }} />;
  }

  const resultName = squaresList ?? (nested || outputOnly ? "print" : accumulator);
  function resultAt(turn: number) {
    return squaresList ? listAt(initialValues, frames, turn) : frames[turn - 1].result.join(", ");
  }

  function comparisonRow(label: string, valueAt: (turn: number) => string) {
    const values = comparison.map(valueAt);
    const different = values[0] !== values[1];
    return <tr key={label} data-different={different || undefined}>
      <th scope="row">{label}{different && <span className="python-comparison-note"> (khác nhau)</span>}</th>
      {values.map((value, index) => <td key={comparison[index]}><code>{value}</code></td>)}
    </tr>;
  }

  return <form className="python-lab" data-phase={phase} data-direction={playback?.direction} data-paused={paused || undefined}
    style={{ "--python-beat": beat + "ms" } as CSSProperties} aria-busy={Boolean(playback) && !paused} aria-label="Chạy từng bước Python" onSubmit={(event) => {
    event.preventDefault();
    if (!canStep) return;
    if (playback?.paused) setPlayback({ ...playback, paused: false });
    else stepForward();
  }}>
    <div className="python-code">
      <div className="python-code-label">Python</div>
      <div className="python-listing">
        {!outputOnly && !nested && <div className="code-line"><span aria-hidden="true">1</span><code>{squaresList ?? accumulator} = {codeInput(initial, "Giá trị khởi tạo của " + (squaresList ?? accumulator), setInitial, "python-initial", initialError)}</code></div>}
        <div className="code-line" data-current={phase === 0 || !error && !finished && current === null || undefined}>
          <span aria-hidden="true">{outputOnly || nested ? 1 : 2}</span>
          <code><b>for</b> {variable} <b>in</b> range(<input aria-label="Các số trong range" aria-describedby={rangeError && rangeError !== error ? noteId + "-range" : noteId}
            aria-invalid={Boolean(rangeError)} autoComplete="off" spellCheck={false} autoCorrect="off" autoCapitalize="none" type="text" size={inputSize(source)} maxLength={72}
            value={source} onChange={(event) => {
              setSource(event.currentTarget.value);
              reset();
            }} />):</code>
        </div>
        {nested && <div className="code-line">
          <span aria-hidden="true">2</span><code>{"    "}<b>for</b> {nested.variable} <b>in</b> range(<input
            aria-label={"Các số trong range của " + nested.variable} aria-describedby={innerRangeError && innerRangeError !== error ? noteId + "-inner" : noteId}
            aria-invalid={Boolean(innerRangeError)} value={innerSource} size={inputSize(innerSource)} maxLength={72} spellCheck={false} autoCorrect="off" autoCapitalize="none"
            onChange={(event) => { setInnerSource(event.currentTarget.value); reset(); }} />):</code>
        </div>}
        <div className="code-line" data-current={phase === 1 || phase === undefined && current !== null || undefined}>
          <span aria-hidden="true">{outputOnly ? 2 : 3}</span><code>
            {nested ? "        print(" : outputOnly ? "    print(" : squaresList ? "    " + squaresList + ".append(" : "    " + accumulator + " "}
            {!nested && !outputOnly && !squaresList && <select aria-label="Phép cập nhật biến" value={operation}
              onChange={(event) => { setOperation(event.currentTarget.value); reset(); }}>
              {["+=", "-=", "*=", "//=", "%=", "="].map((value) => <option key={value}>{value}</option>)}
            </select>}
            {!nested && !outputOnly && !squaresList ? " " : ""}
            {codeInput(body, "Phép tính trong thân vòng lặp", setBody, "python-body", calculationError)}
            {nested || outputOnly || squaresList ? ")" : ""}
          </code>
        </div>
      </div>
      {bounds && <RangeStrip range={bounds} count={outerCount} iterations={outerIterations} label={nested ? variable : undefined} changing={outerChanging} />}
      {innerBounds && <RangeStrip range={innerBounds} count={innerCount} iterations={innerIterations} label={nested?.variable} changing />}
      <p id={noteId} className="python-range-note" aria-live="polite">{error ?? (visibleFrame ? <>
        <span className="python-bindings">{visibleFrame.bindings}</span>
        <span className="python-calculation" style={{ visibility: phase === 0 ? "hidden" : "visible" }} data-emphasis={phase === 1 || undefined}>
          {playback?.direction === "back" || !playback && visibleFrame.reversed ? "Lùi · " : ""}
          {visibleFrame.calculation} = {visibleFrame.result.map(String).join(", ")}
        </span>
      </> : "Sửa mã rồi chạy từng bước.")}</p>
      {initialError && initialError !== error && <span id={noteId + "-python-initial"} className="python-field-message">{initialError}</span>}
      {calculationError && calculationError !== error && <span id={noteId + "-python-body"} className="python-field-message">{calculationError}</span>}
      {rangeError && rangeError !== error && <span id={noteId + "-range"} className="python-field-message">{rangeError}</span>}
      {innerRangeError && innerRangeError !== error && <span id={noteId + "-inner"} className="python-field-message">{innerRangeError}</span>}
    </div>
    <div className="python-run">
      <output className="python-values" aria-live="polite" aria-atomic="true">
        <span className="python-register" data-range-changing={outerChanging || undefined}><code>{variable}</code><strong key={String(current)}>{current?.toString() ?? "—"}</strong></span>
        {nested ? <span className="python-register" data-range-changing><code>{nested.variable}</code><strong key={String(innerCurrent)}>{innerCurrent?.toString() ?? "—"}</strong></span>
          : !outputOnly && !squaresList && <span className="python-register" data-result-register><code>{accumulator}</code><strong key={String(total)}>{total?.toString() ?? "—"}</strong></span>}
        {squaresList && <span className="python-print"><code>{squaresList}</code> = {listAt(initialValues, frames, resultCursor, resultFrame)}</span>}
        {(nested || outputOnly) && <span className="python-print">print → {resultFrame?.result.map(String).join(", ") ?? "—"}</span>}
      </output>
      <div className="python-run-state">
        <p className="python-status">{paused ? "Đã tạm dừng" : phaseLabel ?? (error ? "Chờ sửa mã" : finished && atStart ? "Vòng lặp rỗng"
          : finished ? "Đã chạy xong · " + iterations + " lượt" : atStart ? "Sẵn sàng" : "Lượt " + iterations)}</p>
        <button type="button" className="python-reset" aria-disabled={!canReset}
          onClick={() => { if (canReset) jumpTo(0); }}>Về đầu</button>
      </div>
      <div className="python-actions">
        <button type="button" className="python-key" aria-disabled={!canRewind} onClick={stepBack}>
          <span aria-hidden="true">←</span> Lùi một bước
        </button>
        <button type="submit" className="python-key python-key-run" aria-disabled={!canStep}>
          Chạy một bước <span aria-hidden="true">→</span>
        </button>
      </div>
      <div className="python-auto">
        <button type="button" className="python-key" aria-disabled={!autoRunning && !canAutoStart} onClick={toggleAuto}>
          <span aria-hidden="true">{autoRunning ? "Ⅱ" : "▶"}</span>
          {autoRunning ? "Tạm dừng" : paused ? "Chạy tiếp" : "Chạy tự động"}
        </button>
        <label>Tốc độ
          <select value={speed} onChange={(event) => setSpeed(event.currentTarget.value as Speed)}>
            <option value="0.5">0,5×</option>
            <option value="1">1×</option>
            <option value="1.5">1,5×</option>
          </select>
        </label>
      </div>
      <label className="python-seek">
        <span>Tua</span>
        <input type="range" aria-label="Tua theo lượt" min={0} max={frames.length} step={1} value={cursor}
          aria-valuetext={cursor === 0 ? "Ban đầu" : "Lượt " + cursor + " trên " + frames.length}
          disabled={!canSeek} onChange={(event) => { if (canSeek) jumpTo(event.currentTarget.valueAsNumber); }} />
        <span aria-hidden="true">{cursor}/{frames.length}</span>
      </label>
      {pinnedTurns.length > 0 && <div className="python-pins" role="group" aria-label="Các lượt đã ghim">
        <span aria-hidden="true">Đã ghim</span>
        <div className="python-pin-list">
          {pinnedTurns.map((turn) => <button key={turn} type="button" aria-label={"Tua đến lượt đã ghim " + turn}
            aria-current={cursor === turn ? "step" : undefined} onClick={() => jumpTo(turn)}>{turn}</button>)}
        </div>
      </div>}
      {comparison.length === 2 && <details className="python-comparison">
        <summary>So sánh lượt</summary>
        <table aria-label="So sánh hai lượt đã ghim">
          <thead><tr>
            <th scope="col">Giá trị</th>
            {comparison.map((turn, side) => <th key={side} scope="col">
              <select aria-label={side === 0 ? "Lượt thứ nhất" : "Lượt thứ hai"} value={turn}
                onChange={(event) => selectComparison(side, Number(event.currentTarget.value))}>
                {pinnedTurns.map((pinned) => <option key={pinned} value={pinned}>Lượt {pinned}</option>)}
              </select>
            </th>)}
          </tr></thead>
          <tbody>
            {comparisonRow("range() · " + variable, (turn) => String(frames[turn - 1].rangeValues[0]))}
            {nested && comparisonRow("range() · " + nested.variable, (turn) => String(frames[turn - 1].rangeValues[1]))}
            {comparisonRow("Phép tính", (turn) => frames[turn - 1].calculation)}
            {comparisonRow(resultName, resultAt)}
            {squaresList && initialValues.length + Math.max(...comparison) > 6
              && comparisonRow("Độ dài", (turn) => String(initialValues.length + turn))}
          </tbody>
        </table>
      </details>}
      <details className="python-history" onToggle={(event) => setHistoryOpen(event.currentTarget.open)}>
        <summary>Lịch sử lượt <span>{frames.length}</span></summary>
        {historyOpen && (frames.length ? <div className="python-history-scroll">
          <table aria-label="Lịch sử các lượt đã chạy">
            <thead><tr>
              <th scope="col">Lượt</th>
              {compactHistory ? <th scope="col">Diễn biến</th> : <>
                <th scope="col"><code>range()</code></th>
                <th scope="col">Phép tính</th>
                <th scope="col">Kết quả</th>
              </>}
              <th scope="col" className="python-pin-column">Ghim</th>
            </tr></thead>
            <tbody>{frames.map((frame, index) => {
              const turn = index + 1;
              const isCurrent = cursor === turn;
              const isPinned = pinnedTurns.includes(turn);
              return <tr key={turn} data-current={isCurrent || undefined} onClick={() => jumpTo(turn)}>
                <th scope="row">
                  <button type="button" aria-label={"Tua đến lượt " + turn} aria-current={isCurrent ? "step" : undefined}>
                    {turn}
                  </button>
                </th>
                {compactHistory ? <td className="python-history-detail">
                  <code>{frame.bindings}</code>
                  <code>{frame.calculation}</code>
                  <code>{resultName}{nested || outputOnly ? " → " : " = "}{resultAt(turn)}</code>
                </td> : <>
                  <td><code>{frame.bindings}</code></td>
                  <td><code>{frame.calculation}</code></td>
                  <td><code>{resultName}{nested || outputOnly ? " → " : " = "}{resultAt(turn)}</code></td>
                </>}
                <td className="python-pin-cell">
                  <button type="button" aria-label={"Ghim lượt " + turn} aria-pressed={isPinned}
                    title={isPinned ? "Bỏ ghim lượt " + turn : "Ghim lượt " + turn}
                    onClick={(event) => { event.stopPropagation(); togglePin(turn); }}>
                    <span aria-hidden="true">{isPinned ? "★" : "☆"}</span>
                  </button>
                </td>
              </tr>;
            })}</tbody>
          </table>
        </div> : <p className="python-history-empty">Chạy một bước để lưu lượt đầu tiên.</p>)}
      </details>
    </div>
  </form>;
}
