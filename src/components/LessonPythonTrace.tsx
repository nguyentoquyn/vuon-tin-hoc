import { PythonTransport } from "./PythonTransport";
import { PlayVariables } from "./PlayVariables";
import { Prediction, assess } from "./PythonPrediction";
import type { Reading } from "../lib/readCode";
import "../styles/python-lab.css";
import "./trace-navigation.css";
import Bip from "./Bip";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { TraceFrame, TraceResult } from "../lib/pythonTraceTypes";
import type { JudgeProps } from "./PythonJudge";
import type { Mission } from "../lib/pythonMissions";

const sourceLine = (source: string, line: number | null) => line === null ? "" : (source.split("\n")[line - 1] ?? "").trimEnd();

function errorHint(message: string) {
  if (message.startsWith("EOFError:")) return "Thêm một dòng dữ liệu cho mỗi lần gọi input().";
  if (message.startsWith("NameError:")) return "Tên này chưa có giá trị. Hãy thêm dữ liệu hoặc định nghĩa cần dùng.";
  if (message.includes("Bàn thử không hỗ trợ yêu cầu mạng")) return "Hãy thay yêu cầu mạng bằng dữ liệu thử trong mã.";
  if (message.startsWith("FileNotFoundError:")) return "Bàn thử chưa có tệp này. Hãy thay bằng dữ liệu thử trong mã.";
  if (message.startsWith("ModuleNotFoundError:")) return "Bàn thử chưa có thư viện này.";
  if (message.startsWith("SyntaxError:") || message.startsWith("IndentationError:")) return "Kiểm tra dấu câu và cách thụt lề trong mã.";
  if (message.includes("Cannot stack switch")) return "Bàn thử chưa chạy được ví dụ bất đồng bộ này.";
  if (message.startsWith("SystemExit")) return "Ví dụ đã dừng. Kiểm tra dữ liệu và tham số cần cung cấp.";
  return "";
}

export function LessonPythonTrace({ initialCode, contextCode = "", mission, Judge, onPass, onEdit, draft, reading, onCorrect, editorTools, playground, onTraceState }: {
  onTraceState?: (state:"wait"|"run"|"debug"|"review"|"finish"|null)=>void;
  playground?: {input:string,onInput:(value:string)=>void};
  editorTools?: (source:string)=>React.ReactNode;
  reading?: Reading;
  onCorrect?: () => void;
  initialCode: string;
  contextCode?: string;
  mission?: Mission;
  Judge?: React.ComponentType<JudgeProps>;
  draft?: string;
  onPass?: () => void;
  onEdit?: (code: string) => void;
}) {
  const [opened, setOpened] = useState(!!mission||!!reading||!!playground);
  const [guess,setGuess]=useState("");
  const [prediction,setPrediction]=useState<{answer:ReturnType<typeof assess>}>();
  const guessBox=useRef<HTMLTextAreaElement>(null);
  const [source, setSource] = useState(draft ?? initialCode);
  const [inputData, setInputData] = useState(playground?.input ?? mission?.tests[0][0] ?? "");
  const [judging, setJudging] = useState(false);
  const [result, setResult] = useState<TraceResult | null>(null);
  const [cursor, setCursor] = useState(0);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failure, setFailure] = useState<{ message: string; startup: boolean; automatic: boolean; instant:boolean } | null>(null);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [{ pins, comparison }, setPinned] = useState<{ pins: number[]; comparison: number[] }>({ pins: [], comparison: [] });
  const [historyOpen, setHistoryOpen] = useState(false);
  const worker = useRef<Worker | null>(null);
  const ready = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const editor = useRef<HTMLTextAreaElement>(null);
  const position = useRef<HTMLSpanElement>(null);
  function updatePosition(input: HTMLTextAreaElement) {
    if (!position.current) return;
    const lines=input.value.slice(0,input.selectionStart).split("\n");
    position.current.textContent="Dòng "+lines.length+" · Cột "+(Array.from(lines.at(-1)!).length+1);
  }
  const readout = useRef<HTMLDivElement>(null);
  const output = useRef<HTMLDivElement>(null);
  function visit(target: HTMLElement | null) {
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:"center"});
  }
  function stopRun() {
    stopWorker();
    setBusy(false);
    setLoading(false);
    setRunning(false);
  }
  const frames = result?.frames ?? [];
  const frame = frames[cursor];
  const terminal = Boolean(result && cursor === frames.length - 1);
  const traceState=loading?"wait":busy||running?"run":failure?"debug":!result?null:!terminal?"review":result.error?"debug":"finish";
  useEffect(()=>{onTraceState?.(traceState)},[onTraceState,traceState]);
  const canStep = !judging && !busy && Boolean(source.trim()) && (!result || !terminal);
  const canBack = !busy && !running && cursor > 0;
  const previousValues = new Map(frames[cursor-1]?.values.map((value) => [value.scope + ":" + value.name, value.value]));



  function clearTimer() {
    if (timer.current !== undefined) window.clearTimeout(timer.current);
    timer.current = undefined;
  }

  function stopWorker() {
    clearTimer();
    worker.current?.terminate();
    worker.current = null;
    ready.current = false;
  }

  useLayoutEffect(() => {
    if (!opened || !editor.current) return;
    // Let the browser track wrapped lines without forcing synchronous layout
    // on every keystroke or resize of the Android software keyboard.
    if (CSS.supports("field-sizing", "content")) return;
    const textarea = editor.current;
    const fit = () => {
      textarea.style.height = "auto";
      textarea.style.height = Math.min(textarea.scrollHeight, 304) + "px";
    };
    fit();
    let width = window.innerWidth;
    const onResize = () => {
      if (width === window.innerWidth) return;
      width = window.innerWidth;
      fit();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [opened, source]);

  useEffect(() => () => stopWorker(), []);
  useEffect(() => {
    if (!running || !result) return;
    if (cursor >= frames.length - 1) {
      setRunning(false);
      return;
    }
    const id = window.setTimeout(() => setCursor((value) => value + 1), 850/speed);
    return () => window.clearTimeout(id);
  }, [running, result, cursor, frames.length, speed]);
  useEffect(() => {
    if (!running) return;
    const pause = () => { if (document.hidden) setRunning(false); };
    document.addEventListener("visibilitychange", pause);
    pause();
    return () => document.removeEventListener("visibilitychange", pause);
  }, [running]);

  function invalidate(nextSource: string, nextInput = inputData) {
    setPrediction(undefined);
    setGuess("");
    if (source !== nextSource) setJudging(false);
    if (!playground || nextSource !== source) onEdit?.(nextSource);
    if (nextInput !== inputData) playground?.onInput(nextInput);
    if (busy) stopWorker();
    setBusy(false);
    setLoading(false);
    setRunning(false);
    setFailure(null);
    setResult(null);
    setCursor(0);
    setPinned({ pins: [], comparison: [] });
    setSource(nextSource);
    setInputData(nextInput);
  }

  function start(automatic = false, stdin = inputData, predictionText?:string, instant=false) {
    if (!source.trim() || busy || judging) return;
    setPrediction(undefined);
    setRunning(false);
    setResult(null);
    setCursor(0);
    setPinned({pins:[],comparison:[]});
    setFailure(null);
    setBusy(true);
    setLoading(!ready.current);
    function fail(timedOut = false) {
      const startup = !ready.current;
      stopWorker();
      setBusy(false);
      setLoading(false);
      setRunning(false);
      const message = startup
        ? navigator.onLine
          ? "Chưa khởi động được Python. Hãy thử lại hoặc tải gói Python để dùng khi mất mạng."
          : "Chưa mở được Python trên máy này. Khi có mạng, hãy tải gói Python trong Kho ngoại tuyến."
        : timedOut
          ? "Bàn thử mất quá nhiều thời gian. Hãy giảm dữ liệu hoặc kiểm tra vòng lặp."
          : "Lượt chạy bị gián đoạn. Mã và dữ liệu nhập của bạn vẫn còn trong bàn thử.";
      setFailure({ message, startup, automatic, instant });
    }
    let traceWorker: Worker;
    try {
      traceWorker = worker.current ?? new Worker(new URL("../workers/pythonTrace.worker.ts", import.meta.url), { type: "module" });
      worker.current = traceWorker;
    } catch {
      fail();
      return;
    }
    const setDeadline = (milliseconds: number) => {
      clearTimer();
      timer.current = window.setTimeout(() => fail(true), milliseconds);
    };
    traceWorker.onmessage = (event: MessageEvent<{ type: string; result?: TraceResult }>) => {
      if (traceWorker !== worker.current) return;
      if (event.data?.type === "ready" && !ready.current) {
        ready.current = true;
        setLoading(false);
        setDeadline(8000);
      } else if (event.data?.type === "result" && event.data.result?.frames?.length) {
        const next = event.data.result;
        stopWorker();
        setBusy(false);
        setLoading(false);
        setResult(next);
        if (instant) {
          setCursor(next.frames.length-1);
          if (window.innerWidth < 760 && !next.error) {
            requestAnimationFrame(()=>visit(output.current));
          }
          return;
        }
        if(predictionText!==undefined){
          const answer=assess(next,predictionText);
          setPrediction({answer});
          setCursor(next.frames.length-1);
          if(answer?.match&&reading&&source===initialCode)onCorrect?.();
          return;
        }
        setCursor(next.frames.length > 1 ? 1 : 0);
        setRunning(automatic && next.frames.length > 2);
      } else {
        fail();
      }
    };
    traceWorker.onmessageerror = traceWorker.onerror = () => {
      if (traceWorker !== worker.current) return;
      fail();
    };
    function send(stdin: string) {
      setDeadline(ready.current ? 8000 : 60000);
      try {
        traceWorker.postMessage({ source, stdin });
      } catch {
        fail();
      }
    }
    send(stdin);
  }

  function jumpTo(index: number) {
    setRunning(false);
    setCursor(index);
  }

  function step() {
    if (!canStep || running) return;
    if (!result) start();
    else setCursor((value) => value + 1);
  }

  function toggleAuto() {
    if (running) return setRunning(false);
    if (!canStep) return;
    if (!result) start(true);
    else setRunning(true);
  }

  function togglePin(index: number) {
    setPinned(({ pins: saved, comparison: selected }) => {
      const next = saved.includes(index) ? saved.filter((value) => value !== index) : [...saved, index].sort((a, b) => a - b);
      const kept = selected.filter((value) => next.includes(value));
      return { pins: next, comparison: [...kept, ...next.filter((value) => !kept.includes(value))].slice(0, 2) };
    });
  }

  function chooseComparison(side: number, index: number) {
    setPinned((saved) => {
      const pair = [...saved.comparison];
      if (pair[1 - side] === index) pair[1 - side] = pair[side];
      pair[side] = index;
      return { ...saved, comparison: pair };
    });
  }

  if (!opened) return <button type="button" className="python-try-example" onClick={() => setOpened(true)}>
    <span aria-hidden="true">▶</span> Thử từng bước
  </button>;

  const status = busy ? loading ? "Đang chuẩn bị Python…" : "Đang đọc từng bước…"
    : failure ? "Chưa chạy được" : !result ? "Sẵn sàng"
    : terminal ? result.error ? "Dừng tại dòng lỗi" : result.truncated ? "Đã dừng sau 400 bước" : "Đã chạy xong"
    : running ? "Đang chạy" : "Bước " + cursor + "/" + (frames.length - 1);
  const lineLabel = terminal && result?.error ? "Lỗi tại dòng " + (result.error.line ?? "?")
    : frame?.line ? "Tiếp theo · dòng " + frame.line : "";

  const valueMap = (trace: TraceFrame) => new Map(trace.values.map((value) => [value.scope + ":" + value.name, value.value]));
  const comparisonMaps = comparison.map((index) => valueMap(frames[index]));
  const comparisonKeys = comparison.length === 2 ? [...new Set(comparisonMaps.flatMap((map) => [...map.keys()]))] : [];

  return <section className="python-lab python-trace" data-playground={!!playground || undefined} aria-label="Bàn thử Python theo dòng" aria-busy={busy}>
    <div className="python-code">
      <div className="play-runner trace-actions">
        <strong>Python</strong>
        <button type="button" aria-keyshortcuts={playground?"Control+Enter Meta+Enter":undefined} disabled={busy || judging || !source.trim()} onClick={()=>start(false,inputData,undefined,true)}>
          <span aria-hidden="true">▶ </span>Chạy ngay
        </button>
        <button type="button" disabled={busy || judging || !source.trim()} onClick={()=>{
          if (result) jumpTo(Math.min(1,frames.length-1));
          else start();
          if (window.innerWidth<760) visit(readout.current);
        }}>Từng bước</button>
      </div>
      <div className="trace-links" role="group" aria-label="Đến vùng Python">
        <button type="button" onClick={()=>visit(editor.current)}>Mã</button>
        <button type="button" onClick={()=>visit(readout.current)}>Biến</button>
        <button type="button" onClick={()=>visit(output.current)}>Đầu ra</button>
      </div>
      <label className="trace-editor-label">
        <textarea ref={editor} aria-label={playground?"Mã Python":"Sửa ví dụ Python"} className="trace-editor" value={source} rows={Math.min(10, Math.max(playground?7:3, source.split("\n").length))}
          maxLength={12000} spellCheck={false} autoCorrect="off" autoCapitalize="none" autoComplete="off" wrap="soft"
          onSelect={playground?event=>updatePosition(event.currentTarget):undefined}
          onChange={(event) => {invalidate(event.currentTarget.value);if(playground)updatePosition(event.currentTarget)}}
          onKeyDown={(event) => {
            if(playground && event.key==="Enter" && (event.ctrlKey||event.metaKey) && !event.nativeEvent.isComposing){
              event.preventDefault();
              if(!event.repeat && !busy && !judging && source.trim())start(false,inputData,undefined,true);
              return;
            }
            if (event.key !== "Enter" || event.shiftKey || event.ctrlKey || event.metaKey || event.nativeEvent.isComposing) return;
            const input = event.currentTarget;
            if (input.selectionStart !== input.selectionEnd) return;
            const caret = input.selectionStart;
            const line = source.slice(0, caret).split("\n").pop() ?? "";
            const indentation = line.match(/^\s*/)?.[0] ?? "";
            const inserted = "\n" + indentation + (line.trimEnd().endsWith(":") ? "    " : "");
            event.preventDefault();
            if (source.length + inserted.length > input.maxLength) return;
            invalidate(source.slice(0, caret) + inserted + source.slice(caret));
            requestAnimationFrame(() => editor.current?.setSelectionRange(caret + inserted.length, caret + inserted.length));
          }} />
      </label>
      {playground&&<div className="studio-position"><span ref={position}>Dòng 1 · Cột 1</span><span>Ctrl / ⌘ + Enter để chạy</span></div>}
      {editorTools?.(source)}
      {mission && Judge && <>
        <Judge mission={mission} source={source} tracing={busy} onPass={onPass}
          onBusy={value=>{setJudging(value); if(value) setRunning(false)}}
          onReplay={input=>{setInputData(input);start(true,input)}}/>
        <strong className="trace-caption">Mô phỏng · tối đa 400 bước</strong>
      </>}
      {!playground && source !== initialCode && <button type="button" className="trace-restore" onClick={() => invalidate(initialCode,mission?.tests[0][0] ?? inputData)}>Khôi phục mã gốc</button>}
      {(playground || mission || /\binput\s*\(/.test(source)) && <details className="trace-input" open={playground?true:undefined}><summary>Dữ liệu cho input()</summary>
        <label>Mỗi lần nhập một dòng<textarea aria-label="Dữ liệu cho input()" autoCorrect="off" autoCapitalize="none" spellCheck={false} rows={2} value={inputData} maxLength={4000}
          onChange={(event) => invalidate(source, event.currentTarget.value)} /></label>
      </details>}
      <details className="py-predict" open={reading?true:undefined}>
        <summary>Đoán kết quả</summary>
        {prediction?<Prediction answer={prediction.answer} reading={source===initialCode?reading:undefined}
          jump={jumpTo} modify={()=>editor.current?.focus()} retry={()=>{
            setPrediction(undefined);jumpTo(0);
            requestAnimationFrame(()=>guessBox.current?.focus());
          }}/>:
          <>
            <textarea ref={guessBox} aria-label="Kết quả dự đoán" rows={3} placeholder="Mỗi dòng in trên một dòng" spellCheck={false} autoCapitalize="off"
              maxLength={4096} disabled={busy||judging} value={guess} onChange={e=>setGuess(e.target.value)}/>
            <button type="button" disabled={busy||judging||!source.trim()} onClick={()=>start(false,inputData,guess)}>
              {guess?"Chạy và đối chiếu":"Tôi đoán không in gì"}
            </button>
          </>}
      </details>
      {frame && lineLabel && <div key={cursor} className="trace-current" aria-live="polite">
        <span><span aria-hidden="true">➜ </span>{lineLabel}</span><code>{sourceLine(source, terminal && result?.error ? result.error.line : frame.line)}</code>
      </div>}
      {terminal && result?.error && <>
        <p className="trace-error" role="status">{result.error.message}</p>
        {errorHint(result.error.message) && <p className="trace-tip">{errorHint(result.error.message)}</p>}
        {result.error.message.startsWith("NameError:") && contextCode && contextCode.length + source.length + 2 <= 12000 && !source.startsWith(contextCode)
          && <button type="button" className="trace-restore" onClick={() => invalidate(contextCode + "\n\n" + source)}>Thêm mã Python phía trên</button>}
      </>}
      {terminal && result?.truncated && <p className="trace-error" role="status">Kiểm tra điều kiện dừng hoặc giảm dữ liệu để xem hết chương trình.</p>}
      {terminal && result?.loopNotVisited && <p className="trace-tip">Chưa tới vòng lặp. Nếu vòng lặp nằm trong hàm, hãy thêm lời gọi hàm với dữ liệu thử.</p>}
      {failure && <>
        <p className="trace-error" role="status">{failure.message}</p>
        <div className="trace-retry">
          <button type="button" className="trace-restore" onClick={() => start(failure.automatic,inputData,undefined,failure.instant)}>Thử lại</button>
          {failure.startup && <a className="trace-restore" href="/ngoai-tuyen/?lop=python#goi" target="_blank" rel="noopener">Mở gói Python ↗</a>}
        </div>
      </>}
    </div>
    <div className="python-run">
      <button type="button" className="trace-back-code" onClick={()=>visit(editor.current)}>↑ Về mã</button>
      <div ref={readout} tabIndex={-1} role="group" aria-label="Biến và đầu ra" className="trace-readout" aria-live="polite" aria-atomic="true">
        <div className="trace-heading">Biến {frame?.scope && <span>· {frame.scope}</span>}</div>
        {playground && frame?.values.length ? <PlayVariables frame={frame} previous={frames[cursor-1]} /> : frame?.values.length ? <dl className="trace-variables">{frame.values.map((value) => <div key={value.scope + ":" + value.name + ":" + value.value}
          data-changed={previousValues.get(value.scope + ":" + value.name) !== value.value || undefined}>
          <dt><code>{value.name}</code>{previousValues.get(value.scope + ":" + value.name) !== value.value && <span> {previousValues.has(value.scope + ":" + value.name) ? "↗ Đổi" : "+ Mới"}</span>}{value.scope === "local" && <span> tạm</span>}</dt><dd><code>{value.value}</code></dd>
        </div>)}</dl> : <p className="trace-empty">Chưa có giá trị</p>}
        <div ref={output} tabIndex={-1} role="group" aria-label="Đầu ra" className="trace-output"><span>In ra</span><pre>{frame?.output || "—"}</pre>{frame?.outputClipped && <small>Đã rút gọn kết quả in.</small>}</div>
      </div>
      <div className="python-run-state">
        {!onTraceState && (loading || traceState==="debug") && <Bip size={32} pose={loading?"wait":"hint"}/>}
        <p className="python-status" role="status">{status}</p>
        {busy ? <button type="button" className="python-reset" onClick={stopRun}>Dừng</button>
          : <button type="button" className="python-reset" aria-disabled={!cursor} onClick={() => { if (cursor) jumpTo(0); }}>Về đầu</button>}
      </div>
      <PythonTransport cursor={cursor} last={Math.max(0,frames.length-1)} unit="bước" pins={pins}
        replay={terminal&&frames.length>1} running={running}
        play={terminal&&frames.length>1&&!judging?()=>{setCursor(0);setRunning(true)}:running||canStep?toggleAuto:undefined}
        forward={canStep&&!running?step:undefined} back={canBack?()=>jumpTo(cursor-1):undefined}
        seek={jumpTo} speed={speed} pace={setSpeed}/>
      {pins.length > 0 && <div className="python-pins" role="group" aria-label="Các bước đã ghim"><span>Đã ghim</span><div className="python-pin-list">
        {pins.map((index) => <button key={index} type="button" aria-label={"Tua đến bước đã ghim " + index} aria-current={cursor === index ? "step" : undefined} onClick={() => jumpTo(index)}>{index}</button>)}
      </div></div>}
      {comparison.length === 2 && <details className="python-comparison"><summary>So sánh bước</summary><table aria-label="So sánh hai bước đã ghim">
        <thead><tr><th scope="col">Biến</th>{comparison.map((index, side) => <th key={side} scope="col"><select aria-label={side === 0 ? "Bước thứ nhất" : "Bước thứ hai"} value={index}
          onChange={(event) => chooseComparison(side, Number(event.currentTarget.value))}>{pins.map((pin) => <option key={pin} value={pin}>Bước {pin}</option>)}</select></th>)}</tr></thead>
        <tbody>{comparisonKeys.map((key) => <tr key={key} data-different={(comparisonMaps[0].get(key) ?? "—") !== (comparisonMaps[1].get(key) ?? "—") || undefined}>
          <th scope="row">{key.slice(key.indexOf(":") + 1)}{key.startsWith("local:") ? " · tạm" : ""}</th>{comparisonMaps.map((map, index) => <td key={index}><code>{map.get(key) ?? "—"}</code></td>)}
        </tr>)}<tr data-different={frames[comparison[0]].output !== frames[comparison[1]].output || undefined}><th scope="row">In ra</th>{comparison.map((index) => <td key={index}><code>{frames[index].output || "—"}</code></td>)}</tr></tbody>
      </table></details>}
      <details className="python-history trace-history" onToggle={(event) => setHistoryOpen(event.currentTarget.open)}><summary>Lịch sử bước <span>{Math.max(0, frames.length - 1)}</span></summary>
        {historyOpen && (frames.length ? <ol>{frames.map((item, index) => <li key={index} data-current={cursor === index || undefined}>
          <button type="button" aria-current={cursor === index ? "step" : undefined} onClick={() => jumpTo(index)}>Bước {index} · {item.line ? "dòng " + item.line : "kết thúc"}</button>
          <button type="button" aria-label={"Ghim bước " + index} aria-pressed={pins.includes(index)} onClick={() => togglePin(index)}>{pins.includes(index) ? "★" : "☆"}</button>
        </li>)}</ol> : <p className="python-history-empty">Chưa có bước nào.</p>)}
      </details>
    </div>
  </section>;
}
