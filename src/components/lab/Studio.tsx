import CommandGarden from "./CommandGarden";
import { Scrub, Timeline } from "./Timeline";
import { useEffect, useMemo, useState } from "react";
import { defaults, modes, pairs, simulate, type Run } from "../../lib/lab";
import type { SimulationSlug } from "../../lib/activity";
import Scene from "./Scene";
import Inputs, { type Setup } from "./Inputs";
import Experiments from "./Experiments";
import StudioTools from "./StudioTools";
import { useStudioDisplay } from "./useStudioDisplay";
import "./lab.css";

const tabs = ["Thuật toán", "Lịch sử", "Độ phức tạp", "Thí nghiệm"];
function Panel({
  choose,
  controls,
  run,
  index,
  hidden,
  jump,
  tab,
}: {
  choose?:(value:number)=>void;
  controls?: import("./Timeline").Playback;
  run: Run;
  index: number;
  hidden: boolean;
  jump: (i: number) => void;
  tab: number;
}) {
  const [language, setLanguage] = useState(0);
  const conceal = hidden && run.frames[index].output !== undefined;
  const frame = run.frames[index],
    previous = run.frames[index - 1];
  const code = run.code[language]?.length ? run.code[language] : run.code[0];
  const work = run.frames.slice(0, index + 1).filter((f) => f.work).length;
  return (
    <section className="lab-panel">
      <div className="lab-row">
        <b>{modes[run.mode]}</b>
        <span>
          {frame.search
            ? "Ô đã đọc"
            : run.mode === "sum"
              ? "Phép cộng"
              : "Thao tác chính"}{" "}
          · {work}
        </span>
        {frame.output !== undefined && !hidden && (
          <output>Kết quả · {frame.output}</output>
        )}
      </div>
      <div className="lab-body">
        <div className="lab-visual">
          <div className="lab-stage">
            {conceal ? (
              <b>Dự đoán kết quả trước khi mở đáp án.</b>
            ) : (
              <Scrub step={index} last={run.frames.length-1} jump={jump}><Scene run={run} index={index} choose={choose} /></Scrub>
            )}
          </div>
          {controls&&<Timeline {...controls}/>}
          <div className="lab-caption" role="status">
            {conceal ? (
              "Kết quả đang ẩn"
            ) : (
              <>
                <b>{frame.title}</b> {frame.explanation}
              </>
            )}
          </div>
        </div>
        {tab === 0 && !conceal && (
          <aside>
            <div className="lab-row">
              {run.code.map(
                (lines, i) =>
                  lines.length > 0 && (
                    <button
                      key={i}
                      aria-pressed={lines === code}
                      onClick={() => setLanguage(i)}
                    >
                      {["Mã giả", "Python", "C++17"][i]}
                    </button>
                  ),
              )}
            </div>
            <div className="lab-code" tabIndex={0}>
              {code.map((line, i) => (
                <div
                  key={i}
                  aria-current={i + 1 === frame.line ? "step" : undefined}
                >
                  <small>{i + 1}</small>
                  <code>{line}</code>
                </div>
              ))}
            </div>
            <b>Giá trị biến</b>
            <div className="lab-vars">
              {Object.entries(frame.variables).map(([key, value]) => {
                const old = previous?.variables[key];
                return (
                  <div key={key}>
                    <code>{key}</code>{" "}
                    <strong key={value}>
                      {old !== undefined && old !== value ? `${old} → ` : ""}
                      {value}
                    </strong>
                  </div>
                );
              })}
            </div>
          </aside>
        )}
        {tab === 1 && (
          <aside className="lab-log">
            {run.frames.map((f, i) => (
              <button
                key={i}
                aria-pressed={i === index}
                onClick={() => jump(i)}
              >
                {i} ·{" "}
                {hidden && (i > index || f.output !== undefined)
                  ? "Bước tiếp theo"
                  : f.title}
              </button>
            ))}
          </aside>
        )}
        {tab === 2 && (
          <aside>
            <h3>Thời gian</h3>
            <p>{run.complexity}</p>
            <p>
              {frame.search
                ? "n là số phần tử trong dãy. Đếm mỗi lần đọc ô để xét, kể cả khi cần kiểm tra thêm điều kiện."
                : "Đếm các phép tính, lệnh di chuyển hoặc kiểm tra điều kiện trong ví dụ."}
            </p>
            <p>
              Bộ nhớ phụ của thuật toán · O(1). Lịch sử phát lại được lưu riêng.
            </p>
          </aside>
        )}
      </div>
    </section>
  );
}

function initial(slug: SimulationSlug): Setup {
  return { mode: pairs[slug][0], config: defaults };
}
function alternate(a: Setup): Setup {
  const { mode, config: c } = a;
  if (mode === "binary" || mode === "linear")
    return { mode: mode === "binary" ? "linear" : "binary", config: c };
  const changes = {
    points: { reverse: c.reverse === "0" ? "1" : "0" },
    grid: { moves: "PFF" },
    draw: { turns: "3", angle: "120" },
    score: { op: c.op === ">=" ? ">" : ">=" },
    quiz: { answer: c.answer === "8" ? "6" : "8" },
    sum: { stop: c.stop === "5" ? "4" : "5" },
  };
  return { mode, config: { ...c, ...changes[mode] } };
}

function decode(raw: string, slug: SimulationSlug) {
  const data = JSON.parse(raw);
  function checked(s: Setup) {
    if (!pairs[slug].includes(s.mode)) throw Error();
    const config = { ...defaults };
    for (const key of Object.keys(defaults) as (keyof typeof defaults)[]) {
      if (typeof s.config[key] !== "string" || s.config[key].length > 600)
        throw Error();
      config[key] = s.config[key];
    }
    simulate(s.mode, config);
    return { mode: s.mode, config };
  }
  return {
    a: checked(data.a),
    b: data.b ? checked(data.b) : null,
    second: Number.isSafeInteger(data.second) ? Math.max(0, data.second) : 0,
    independent: !!data.b && data.independent === true,
    position: Number.isSafeInteger(data.position)
      ? Math.max(0, data.position)
      : 0,
  };
}

export default function Studio({ slug }: { slug: SimulationSlug }) {
  const [a, setA] = useState(() => initial(slug));
  const [b, setB] = useState<Setup | null>(null);
  const [position, seek] = useState(0);
  const [independent, split] = useState(false);
  const [second, setSecond] = useState(0);
  const [playing, play] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [tab, setTab] = useState(0);
  const [pins, pin] = useState<number[]>([]);
  const [hidden, hide] = useState(false);
  const [present, project] = useState(false);
  const { fullscreen, toggleFullscreen } = useStudioDisplay(present, project, play);
  const [watch, observe] = useState("");
  const [notice, tell] = useState("");
  const [saved, save] = useState<string[]>([]);
  const [revision, refresh] = useState(0);
  const key = "gallery:v1:" + slug;
  const runs = useMemo(
    () => [
      simulate(a.mode, a.config),
      ...(b ? [simulate(b.mode, b.config)] : []),
    ],
    [a, b],
  );
  const synced = !!b && !independent;
  const [editing, setEditing] = useState(false);
  const shared = useMemo(() => {
    const tracks = runs.map((run) =>
      run.frames.flatMap((f, i) =>
        i === 0 ||
        f.output !== undefined ||
        (f.search
          ? f.search.phase === "compare" &&
            run.frames[i - 1]?.search?.phase === "inspect"
          : f.work)
          ? [i]
          : [],
      ),
    );
    return Array.from(
      { length: Math.max(...tracks.map((t) => t.length)) },
      (_, i) => tracks.map((t) => t[Math.min(i, t.length - 1)]),
    );
  }, [runs]);
  const timeline = useMemo(
    () => synced ? shared : runs[0].frames.map((_, i) => [i]),
    [synced, shared, runs],
  );
  const last = timeline.length - 1;
  const pos = Math.min(last, position);
  const active = timeline[pos][0];
  const frame = runs[0].frames[active];
  const variables = useMemo(() => Array.from(
    new Set(runs[0].frames.flatMap((f) => Object.keys(f.variables))),
  ), [runs]);
  function jump(n: number) {
    play(false);
    seek(Math.min(last, Math.max(0, n)));
  }
  function reset() {
    jump(0);
    setSecond(0);
  }
  function change(first: Setup, other: Setup | null = null) {
    setA(first);
    setB(other);
    reset();
    pin([]);
    observe("");
    tell("");
    refresh((v) => v + 1);
  }
  function restore(raw: string) {
    try {
      const data = decode(raw, slug);
      change(data.a, data.b);
      split(data.independent);
      setSecond(data.second);
      seek(data.position);
    } catch {
      tell("Cấu hình không hợp lệ. Hãy chọn mẫu ban đầu.");
    }
  }
  useEffect(() => {
    const raw = new URLSearchParams(location.search).get("lab");
    if (raw) restore(raw);
    try {
      localStorage.setItem("recent:" + slug, String(Date.now()));
      const list = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(list))
        save(list.filter((v) => typeof v === "string").slice(0, 8));
    } catch {}
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(last, pos + 1);
      const upcoming = runs[0].frames[timeline[next][0]];
      seek(next);
      if (
        next === last ||
        (watch && upcoming.variables[watch] !== frame.variables[watch])
      )
        play(false);
    }, 1000 / speed);
    return () => clearTimeout(timer);
  }, [playing, pos, last, speed, watch, timeline, frame, runs]);
  function toggle() {
    if (pos === last) seek(0);
    play(!playing);
  }
  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if (e.defaultPrevented || e.isComposing || document.querySelector("dialog[open]")) return;
      if (e.key === "Escape") {
        project(false);
        return;
      }
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        !(e.target instanceof HTMLElement && e.target.matches(".lab.vt-studio"))
      )
        return;
      switch (e.key.toLowerCase()) {
        case " ":
          toggle();
          break;
        case "arrowleft":
          jump(pos - 1);
          break;
        case "arrowright":
          jump(pos + 1);
          break;
        case "home":
          jump(0);
          break;
        case "end":
          jump(last);
          break;
        case "r":
          reset();
          break;
        case "f":
          void toggleFullscreen();
          break;
        default:
          return;
      }
      e.preventDefault();
    }
    window.addEventListener("keydown", handle);
    return () => window.removeEventListener("keydown", handle);
  });
  const garden = a.mode==="grid" && !b && tab===0;
  const controls = {position:pos,last,jump,toggle,speed,setSpeed,playing,reset};
  const snapshot = JSON.stringify({ a, b, position: pos, second, independent });
  const [link, setLink] = useState("");
  useEffect(() => setLink(""), [snapshot]);
  async function share() {
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set("lab", snapshot);
    setLink(url.href);
    try {
      await navigator.clipboard.writeText(url.href);
      tell("Đã sao chép liên kết.");
    } catch {
      tell("Chọn và sao chép liên kết bên dưới.");
    }
  }
  function compare() {
    if (b) {
      change(a);
      split(false);
      return;
    }
    const other = alternate(a);
    try {
      simulate(other.mode, other.config);
      change(a, other);
      split(false);
    } catch (e) {
      tell((e as Error).message);
    }
  }
  return (
    <div className="lab vt-studio" role="region" aria-keyshortcuts="Space ArrowLeft ArrowRight Home End R F" tabIndex={0} aria-label="Phòng thực hành">
      <StudioTools masked={hidden}>
        <button onClick={compare} aria-pressed={!!b}>
          So sánh
        </button>
        <button onClick={() => project(!present)} aria-pressed={present}>
          {present ? "Thoát trình chiếu" : "Trình chiếu"}
        </button>
        <button onClick={() => hide(!hidden)} aria-pressed={hidden}>
          {hidden ? "Hiện kết quả" : "Ẩn kết quả"}
        </button>
        {fullscreen !== undefined && <button aria-pressed={fullscreen} onClick={toggleFullscreen}>
          {fullscreen ? "Thoát toàn màn hình" : "Toàn màn hình"}
        </button>}
        <button onClick={share}>Chia sẻ</button>
        <button
          onClick={() => {
            const list = [
              snapshot,
              ...saved.filter((s) => s !== snapshot),
            ].slice(0, 8);
            save(list);
            try {
              localStorage.setItem(key, JSON.stringify(list));
              tell("Đã lưu cấu hình trên máy.");
            } catch {
              tell("Đã lưu tạm trong trang này.");
            }
          }}
        >
          Lưu cấu hình
        </button>
        {!!saved.length && (
          <select
            aria-label="Cấu hình đã lưu"
            value=""
            onChange={(e) => restore(e.target.value)}
          >
            <option value="" disabled>
              Mở bản lưu
            </option>
            {saved.map((s, i) => (
              <option key={i} value={s}>
                Bản {i + 1} {i === 0 ? "· gần nhất" : ""}
              </option>
            ))}
          </select>
        )}
      </StudioTools>
      {notice && <p role="status">{notice}</p>}
      {link && (
        <input
          aria-label="Liên kết chia sẻ"
          readOnly
          value={link}
          onFocus={(e) => e.target.select()}
          style={{ width: "100%" }}
        />
      )}
      <div className="vt-head">
      <button
        className="lab-edit"
        aria-expanded={editing}
        onClick={() => setEditing(!editing)}
      >
        {editing ? "Thu gọn" : "Đổi dữ liệu"} · {modes[a.mode]}
        {b ? " / " + modes[b.mode] : ""} {editing ? "▴" : "▾"}
      </button>
      <select aria-label="Góc nhìn" value={tab} onChange={e=>setTab(+e.target.value)}>
        {tabs.map((t,i)=><option value={i} key={t}>{i===0&&a.mode==="grid"&&!b?"Xếp lệnh":t}</option>)}
      </select>
      </div>
      <div className={editing ? "lab-config expanded" : "lab-config"}>
        <Inputs
          key={revision}
          slug={slug}
          setup={a}
          apply={(next) => {
            change(next, b);
            if (next.mode === a.mode) setEditing(false);
          }}
        />
        {b && (
          <>
            <div className="lab-row">
              <b>Bản thứ hai</b>
              <label>
                <input
                  type="checkbox"
                  checked={independent}
                  onChange={() => {
                    play(false);
                    pin([]);
                    if (synced) {
                      seek(active);
                      setSecond(timeline[pos][1]);
                    } else {
                      const aligned = shared.findIndex(
                        (pair) => pair[0] >= active && pair[1] >= second,
                      );
                      seek(aligned < 0 ? shared.length - 1 : aligned);
                    }
                    split(!independent);
                  }}
                />{" "}
                Tua độc lập
              </label>
              {!independent && (
                <small>
                  Đồng bộ theo lượt thao tác chính. Bản hoàn tất trước giữ kết
                  quả.
                </small>
              )}
            </div>
            <Inputs
              key={"b" + revision}
              slug={slug}
              setup={b}
              apply={(next) => {
                change(a, next);
                if (next.mode === b.mode) setEditing(false);
              }}
            />
          </>
        )}
      </div>

      {garden ? <>
        <CommandGarden moves={a.config.moves} run={runs[0]} controls={controls} hidden={hidden}
          apply={(moves,n)=>{change({...a,config:{...a.config,moves}});seek(n)}}/>
        <details className="vg-source">
          <summary>Mã giả và giá trị biến</summary>
          <div className="lab-code">{runs[0].code[0].map((line,i)=><div key={i} aria-current={frame.line===i+1?"step":undefined}><small>{i+1}</small><code>{line}</code></div>)}</div>
          {(!hidden||frame.output===undefined)&&<p>{Object.entries(frame.variables).map(([key,v])=>key+" = "+v).join(" · ")}</p>}
          <small>Chọn thẻ rồi dùng Alt + ← / → để đổi vị trí hoặc Delete để bỏ thẻ.</small>
        </details>
      </> : <div className={b ? "lab-dual" : ""}>
        {runs.map((run, i) => {
          const index =
            i && independent
              ? Math.min(second, run.frames.length - 1)
              : timeline[pos][i];
          return (
            <div key={i}>
              <Panel controls={b?undefined:controls}
                choose={b?undefined:(v)=>{change({...a,config:{...a.config,target:String(v)}});play(true)}}
                run={run}
                index={index}
                tab={tab}
                hidden={hidden}
                jump={(n) => {
                  if (i && independent) setSecond(n);
                  else if (synced) {
                    split(true);
                    pin([]);
                    jump(0);
                    seek(i ? active : n);
                    setSecond(i ? n : timeline[pos][1]);
                  } else jump(n);
                }}
              />
              {!!i && independent && (
                <label>
                  Bước {index} / {run.frames.length - 1}
                  <input
                    type="range"
                    min={0}
                    max={run.frames.length - 1}
                    value={index}
                    onChange={(e) => setSecond(+e.target.value)}
                  />
                </label>
              )}
            </div>
          );
        })}
      </div>}
      {b&&<Timeline {...controls}/>}
      <details className="vg-breaks"><summary>Ghim bước và đặt điểm dừng</summary>
      <div className="lab-row">
        <button
          onClick={() =>
            pin(
              pins.includes(pos)
                ? pins.filter((n) => n !== pos)
                : [...pins, pos],
            )
          }
        >
          {pins.includes(pos) ? "Bỏ ghim" : "Ghim bước"}
        </button>
        {pins.map((n) => (
          <button key={n} onClick={() => jump(n)}>
            ↳ {n}
          </button>
        ))}
        <label>
          Dừng khi biến đổi{" "}
          <select value={watch} onChange={(e) => observe(e.target.value)}>
            <option value="">Tắt</option>
            {variables.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <button onClick={reset}>Đặt lại</button>
      </div>
      </details>
      {tab === 3 && (
        <Experiments
          key={a.mode}
          mode={a.mode}
          apply={(next) => change(next)}
        />
      )}
      <details>
        <summary>Phím tắt</summary>Khi khung mô phỏng được chọn: Space · Phát / dừng　← → · Từng bước　Home /
        End · Đầu / cuối　R · Đặt lại　F · Toàn màn hình　Esc · Thoát
      </details>
    </div>
  );
}
