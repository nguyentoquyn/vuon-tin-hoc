import { editors } from "./editors";
import SortGarden from "./SortGarden";
import { Scrub, Timeline } from "./Timeline";
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import NetworkLens from "./NetworkLens";
import SequenceLens from "./SequenceLens";
import PatternLens from "./PatternLens";
import type { AdvancedFrame } from "../../lib/advanced-types";
import { advancedBySlug } from "../../lib/advanced";
import {frameChanges} from "../../lib/frameChanges";
import "./lab.css";
import "./advanced.css";

import AlgorithmArt from "./AlgorithmArt";
import StudioTools from "./StudioTools";
import { useStudioDisplay } from "./useStudioDisplay";

const FrameArt = memo(AlgorithmArt);
const lenses = {
  graph: NetworkLens, structure: NetworkLens, math: PatternLens, dp: PatternLens,
  greedy: SequenceLens, technique: SequenceLens, sort: SequenceLens, string: SequenceLens,
};

// Pass primitives so untouched cells skip reconciliation on every trace step.
const GridCell = memo(function GridCell({
  label, value, active, done, changed,
}: {
  label: string | number;
  value: string | number | null;
  active: boolean;
  done: boolean;
  changed: boolean;
}) {
  return (
    <div data-now={active || undefined} data-hit={done || undefined}>
      <small>{label}</small>
      <strong key={String(value)} data-changed={changed || undefined}>
        {value ?? "·"}
      </strong>
    </div>
  );
});

const FrameGrid = memo(function FrameGrid({
  frame, previous,
}: { frame: AdvancedFrame; previous?: AdvancedFrame }) {
  const values = frame.values!;
  const columns = frame.columns ?? Math.min(values.length, 12);
  const active = new Set(frame.active);
  const done = new Set(frame.done);
  return (
    <div
      className="lab-cells advanced-grid"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(2.9rem, 1fr))` }}
    >
      {values.map((value, i) => (
        <GridCell
          key={i}
          label={frame.labels?.[i] ?? i}
          value={value}
          active={active.has(i)}
          done={done.has(i)}
          changed={!!previous?.values && previous.values[i] !== value}
        />
      ))}
    </div>
  );
});

export default function AdvancedStudio({ slug }: { slug: string }) {
  const lab = advancedBySlug.get(slug)!;
  const Lens = lenses[lab.category];
  const initialInput = lab.examples[0].input;
  const [input, setInput] = useState(initialInput);
  const [appliedInput, setAppliedInput] = useState(initialInput);
  const [frames, setFrames] = useState(() => lab.run(initialInput));
  const [position, seek] = useState(0);
  const [playing, play] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [error, setError] = useState("");
  const [hidden, hide] = useState(false);
  const [present, presentMode] = useState(false);
  const { fullscreen, toggleFullscreen } = useStudioDisplay(present, presentMode, play);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [codeOpen,setCodeOpen]=useState(true);
  useEffect(()=>setCodeOpen(!matchMedia("(max-width: 760px)").matches),[]);
  const [link, setLink] = useState("");
  const activeLine = useRef<HTMLButtonElement>(null);
  const codePane = useRef<HTMLDivElement>(null);
  const gridPane = useRef<HTMLDivElement>(null);
  const last = frames.length - 1;
  const frame = frames[position];
  const previous = frames[position - 1];
  const visits = useMemo(() => {
    const rows = lab.code.map(() => [] as number[]);
    frames.forEach(({line}, step) => rows[line]?.push(step));
    return rows;
  }, [frames, lab]);
  const sortReady=lab.category==="sort" && !playing && position===0 && (frame.values?.length??0)>1;

  const [past,remember]=useState<string[]>([]);
  const Editor=editors.get(slug);
  const editing=Editor && !hidden && !playing && position===0;
  const ready = editing || sortReady;
  const [feedback, setFeedback] = useState({id: 0, text: "Thử trực tiếp"});
  // Editors reset on new input. Keep the keyboard on the corresponding
  // control instead of dropping focus back at the top of the document.
  const editorPane = useRef<HTMLDivElement>(null);
  const focusIndex = useRef(-1);
  const editorControls = "button,input,select,textarea";
  useLayoutEffect(() => {
    const index = focusIndex.current;
    focusIndex.current = -1;
    const pane = editorPane.current;
    if (!pane || index < 0 || document.activeElement !== document.body) return;
    const controls = pane.querySelectorAll<HTMLElement>(editorControls);
    const next = controls[index];
    if (next && !next.matches(":disabled")) next.focus();
    else pane.querySelector<HTMLElement>("button:enabled,input:enabled")?.focus();
  }, [appliedInput]);
  function apply(value:string, undo=false) {
    play(false);
    setInput(value);
    setLink("");
    try {
      if (value.length > 4000) throw Error("Dữ liệu dài quá 4.000 ký tự.");
      const result = lab.run(value);
      const pane = editorPane.current;
      const active = document.activeElement;
      if (value !== appliedInput && pane && active instanceof HTMLElement &&
          pane.contains(active) && active.matches(":focus-visible")) {
        focusIndex.current = Array.from(pane.querySelectorAll<HTMLElement>(editorControls)).indexOf(active);
      }
      seek(0);
      if (value!==appliedInput) setFeedback(old => ({
        id: old.id + 1, text: undo ? "Đã hoàn tác" : "Đã cập nhật"
      }));
      if (value!==appliedInput) remember(old=>undo ? old.slice(0,-1) : [...old.slice(-19),appliedInput]);
      setFrames(result);
      setAppliedInput(value);
      setError("");
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Dữ liệu chưa hợp lệ.",
      );
    }
  }

  useEffect(() => {
    try {
      localStorage.setItem("recent:" + slug, String(Date.now()));
    } catch {}
    const query = new URLSearchParams(location.search).get("du-lieu");
    if (query !== null) apply(query);
  }, [slug]);

  useEffect(() => {
    if (!playing) return;
    if (position >= last) {
      play(false);
      return;
    }
    const timer = window.setTimeout(() => {
      seek(position + 1);
      if (position + 1 === last) play(false);
    }, 850 / speed);
    return () => clearTimeout(timer);
  }, [playing, position, last, speed]);

  useEffect(() => {
    const line = activeLine.current;
    const pane = codePane.current;
    if (!line || !pane || pane.scrollHeight <= pane.clientHeight) return;
    const top =
      line.getBoundingClientRect().top - pane.getBoundingClientRect().top;
    if (top < 0 || top + line.offsetHeight > pane.clientHeight)
      pane.scrollTop += top - 8;
  }, [frame.line,codeOpen]);

  useEffect(() => {
    const pane = gridPane.current;
    if (!pane || (position !== 0 && !frame.active?.length)) return;
    if (pane.scrollWidth <= pane.clientWidth) return;
    if (position === 0) {
      pane.scrollLeft = 0;
      return;
    }
    const active = pane.querySelector<HTMLElement>(
      '.advanced-grid > [data-now="true"]',
    );
    if (!active) return;
    const bounds = pane.getBoundingClientRect();
    const cell = active.getBoundingClientRect();
    if (cell.left < bounds.left || cell.right > bounds.right) {
      pane.scrollLeft += cell.left - bounds.left - 8;
    }
  }, [frame, position, hidden]);

  function goto(step: number) {
    play(false);
    seek(Math.max(0, Math.min(last, step)));
  }

  function toggle() {
    if (position === last) seek(0);
    play(!playing);
  }

  function share() {
    const url = new URL(location.href);
    url.searchParams.set("du-lieu", appliedInput);
    setLink(url.href);
    navigator.clipboard?.writeText(url.href).catch(() => {});
  }

  const masked = hidden && frame.output !== undefined;
  const changes=!masked&&previous?frameChanges(previous,frame):[];
  return (
    <div
      className="lab advanced-lab"
      role="region"
      aria-keyshortcuts="Space ArrowLeft ArrowRight Home End F"
      tabIndex={0}
      aria-label="Phòng thực hành thuật toán"
      onKeyDown={(event) => {
        if (event.key === "Escape" && present && !event.defaultPrevented) {
          presentMode(false);
          return;
        }
        if (
          event.defaultPrevented ||
          event.nativeEvent.isComposing ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          event.target !== event.currentTarget
        )
          return;
        if (event.key === "ArrowRight") goto(position + 1);
        else if (event.key === "ArrowLeft") goto(position - 1);
        else if (event.key === "Home") goto(0);
        else if (event.key === "End") goto(last);
        else if (event.key === " ") toggle();
        else if (event.key.toLowerCase() === "f") void toggleFullscreen();
        else return;
        event.preventDefault();
      }}
    >
      <StudioTools masked={hidden}>
        <button onClick={() => presentMode(!present)} aria-pressed={present}>
          {present ? "Thoát trình chiếu" : "Trình chiếu"}
        </button>
        <button onClick={() => hide(!hidden)} aria-pressed={hidden}>
          {hidden ? "Hiện kết quả" : "Ẩn kết quả"}
        </button>
        {fullscreen !== undefined && <button aria-pressed={fullscreen} onClick={toggleFullscreen}>
          {fullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
        </button>}
        <button onClick={share}>Chia sẻ dữ liệu</button>
      </StudioTools>
      {link && (
        <input
          value={link}
          readOnly
          aria-label="Liên kết chia sẻ dữ liệu"
          onFocus={(event) => event.currentTarget.select()}
        />
      )}
      {!present && (
        <details className="advanced-data">
          <summary>Đổi dữ liệu và thử ví dụ</summary>
          <form
            className="lab-input"
            onSubmit={(event) => {
              event.preventDefault();
              apply(input);
            }}
          >
            <label>
              {lab.inputLabel}
              <textarea
                value={input}
                spellCheck={false}
                autoCorrect="off"
                autoCapitalize="none"
                maxLength={4000}
                onChange={(event) => {
                  setInput(event.target.value);
                  setLink("");
                }}
              />
            </label>
            <div className="lab-row">
              <button className="lab-primary">Áp dụng</button>
              {lab.examples.map(({ label, input: preset }) => (
                <button type="button" key={label} onClick={() => apply(preset)}>
                  {label}
                </button>
              ))}
            </div>
          </form>
        </details>
      )}
      {error && (
        <p role="alert">{error} Mô phỏng vẫn hiển thị lần chạy gần nhất.</p>
      )}
      <section className="lab-panel">
        <div className="lab-body">
          <div className="lab-visual">
            <Timeline position={position} last={last} jump={goto} toggle={toggle} speed={speed} setSpeed={setSpeed} playing={playing}
              stepTitle={hidden ? undefined : i => frames[i]?.title}/>
            {(Editor || lab.category==="sort") && !hidden && <div className="ve-tools">
              {ready?<span role="status"><b key={feedback.id} className={feedback.id ? "ve-success" : undefined}>{feedback.id ? "✓" : "✦"} {feedback.text}</b></span>:<button onClick={()=>goto(0)}>↶ Chỉnh trên hình</button>}
              {ready&&<button disabled={!past.length} onClick={()=>apply(past.at(-1)!,true)}>↶ Hoàn tác</button>}
              {ready&&<button disabled={!past.length&&appliedInput===initialInput} onClick={()=>apply(initialInput)}>Mẫu gốc</button>}
            </div>}
            {editing ? <div className="ve-editor" ref={editorPane}>
              <Editor key={slug+"-"+(lab.category==="structure"?"":appliedInput)} slug={slug} input={appliedInput} apply={v=>apply(v)}/>
            </div> : <div className="lab-stage advanced-stage">
              {masked ? (
                <p>
                  Kết quả đang ẩn. Hãy giải thích bước cuối trước khi mở đáp án.
                </p>
              ) : (
                <>
                  {sortReady?<SortGarden key={appliedInput} values={frame.values!.map(Number)} apply={apply}/>:<Scrub step={position} last={last} jump={goto}>
                  <div
                    className="algorithm-scene"
                    data-family={lab.category}
                    aria-hidden="true"
                  >
                    <FrameArt
                      slug={slug}
                      frame={frame}
                      previous={previous}
                      compact={false}
                    />
                  </div>
                  </Scrub>}
                  {!sortReady && !!frame.values?.length && (
                    <div className="advanced-grid-scroll" ref={gridPane}>
                      <FrameGrid frame={frame} previous={previous} />
                    </div>
                  )}
                  {frame.output !== undefined && (
                    <p className="advanced-result">
                      <b>{frame.output}</b>
                    </p>
                  )}
                </>
              )}
            </div>}
            {!editing && !masked && !sortReady && (frame.graph || !!frame.values?.length) && (
              <div className="lab-row advanced-legend">
                <small>
                  <span data-highlight /> Đang xét
                </small>
                <small>
                  <span data-finished /> Đã xử lý
                </small>
              </div>
            )}
            {!editing&&<div className="trace-change" aria-live={playing ? "off" : "polite"}>
              <h2>{masked ? "Hoàn tất" : frame.title}</h2>
              {changes.length>0&&<div className="trace-diff" key={position}>
                <div className="trace-head"><span>Bước {position}</span><span>Trước</span><span>Sau</span></div>
                {changes.map(({label,before,after},i)=><div className="trace-pair" key={i}>
                  <span>{label}</span><samp>{before}</samp><samp>{after}</samp>
                </div>)}
              </div>}
              {!masked && <p>{frame.detail}</p>}
            </div>}
          </div>
          <aside className="advanced-inspector" aria-label="Theo dõi thuật toán">
            {!masked && <div className="trace-lens" data-topic={lab.category}>
              <Lens slug={slug} frame={frame} previous={hidden && previous?.output !== undefined ? undefined : previous}/>
            </div>}
            <details className="trace-code" open={codeOpen} onToggle={e=>setCodeOpen(e.currentTarget.open)}>
            <summary>Mã giả <small>Dòng {frame.line+1}</small></summary>
            {!hidden && <p className="trace-hint">Chọn dòng để đến lần thực hiện kế tiếp.</p>}
            <div className="lab-code" role="region" aria-label="Mã giả" tabIndex={hidden ? 0 : undefined} ref={codePane}>
              {lab.code.map((line, index) => {
                const hits = visits[index];
                const target = hits.find(i => i > position) ?? hits[0];
                const hint = hidden ? "" : target === undefined ? "Bỏ qua với dữ liệu này" :
                  target === position ? "Chỉ thực hiện ở bước này" :
                  (target < position ? "Quay lại bước " : "Tới bước ") + target;
                return <button
                  className="trace-line" type="button"
                  disabled={hidden || !hits.length}
                  aria-disabled={target === position || undefined}
                  onClick={() => { if (target !== position) goto(target); }}
                  title={hint}
                  aria-description={hint || undefined}
                  key={index}
                  ref={index === frame.line ? activeLine : undefined}
                  aria-current={index === frame.line ? "step" : undefined}
                >
                  <small>{index + 1}</small>
                  <code>{line}</code>
                  {!hidden && <span className="trace-marks" aria-hidden="true">
                    {hits.map(i => <i key={i} style={{left:100*i/(last||1)+"%"}} data-phase={i===position?"now":i<position?"past":"next"} />)}
                  </span>}
                </button>;
              })}
            </div>
            </details>
            {!masked && frame.vars && (
              <dl className="advanced-vars">
                {Object.entries(frame.vars).map(([name, value]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd
                      key={value}
                      data-changed={
                        (previous?.vars && previous.vars[name] !== value) ||
                        undefined
                      }
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </aside>
        </div>
      </section>

      {!present && (
        <details
          className="advanced-data"
          open={historyOpen}
          onToggle={(event) => setHistoryOpen(event.currentTarget.open)}
        >
          <summary>Lịch sử thực thi</summary>
          <ol className="advanced-history">
            {historyOpen &&
              frames.map((step, index) => (
                <li key={index}>
                  <button
                    aria-current={index === position ? "step" : undefined}
                    onClick={() => goto(index)}
                  >
                    {index} ·{" "}
                    {hidden && (index > position || step.output !== undefined)
                      ? "Bước tiếp theo"
                      : step.title}
                  </button>
                </li>
              ))}
          </ol>
        </details>
      )}
    </div>
  );
}
