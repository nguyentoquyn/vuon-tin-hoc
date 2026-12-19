import { useEffect, useRef, useState } from "react";
import { playUrl, type Band } from "../lib/game/model.ts";
import { GameMark } from "./GameMarks.tsx";

function Stopwatch({ paused }: { paused: boolean }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (paused) return;
    let timer = 0;
    function sync() {
      clearInterval(timer);
      if (!document.hidden && !document.querySelector("dialog[open], .feedback-hint[open]")) {
        timer = window.setInterval(() => setSeconds(value => value + 1), 1000);
      }
    }
    sync();
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("toggle", sync, true);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("toggle", sync, true);
    };
  }, [paused]);
  return <span className="class-time" role="timer" aria-label="Thời gian làm bài">
    {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2,"0")}
  </span>;
}

export default function ClassTools({ band, id, title, paused, attempt, link }: { link?: string; title: string; band: Band; id: string; paused: boolean; attempt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const address = useRef<HTMLInputElement>(null);
  const [showTime, setShowTime] = useState(false);
  const [project, setProject] = useState(false);
  const [result, setResult] = useState("");
  const url = location.origin + (link ?? playUrl({band, mode:"luyen", id}));
  useEffect(() => {
    if (!project) return;
    const root = document.documentElement;
    root.classList.add("game-project");
    function leave(event: KeyboardEvent) {
      if (event.key === "Escape" && !document.querySelector("dialog[open]")) setProject(false);
    }
    window.addEventListener("keydown", leave);
    return () => {
      root.classList.remove("game-project");
      window.removeEventListener("keydown", leave);
    };
  }, [project]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setResult("Đã sao chép liên kết luyện tập.");
    } catch {
      address.current?.focus();
      address.current?.select();
      setResult("Chọn Sao chép trong trình đơn hoặc nhấn Ctrl+C.");
    }
  }
  return <>
    {showTime && <Stopwatch key={attempt} paused={paused} />}
    <button type="button" className="class-trigger" aria-label="Công cụ lớp học" aria-haspopup="dialog"
      onClick={event => { event.currentTarget.focus({ preventScroll:true }); setResult(""); dialog.current?.showModal(); }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="3"/><path d="M12 17v4m-5 0h10M10 7l5 3-5 3Z"/>
      </svg><span>Lớp học</span>
    </button>
    <dialog className="game-settings class-panel" ref={dialog} aria-labelledby="class-title">
      <div className="panel-title"><h2 id="class-title">Công cụ lớp học</h2>
        <button type="button" aria-label="Đóng công cụ" className="icon-button" onClick={()=>dialog.current?.close()}><GameMark name="close"/></button></div>
      <strong className="class-topic">{title}</strong>
      <label className="sound-setting"><input type="checkbox" checked={showTime} onChange={e=>setShowTime(e.target.checked)}/> {showTime ? "Tắt và đặt lại đồng hồ" : "Bấm giờ từ bây giờ"}</label>
      <section>
        <h3>Gửi đề cho cả lớp</h3>
        <p>Học sinh mở đúng câu này để luyện tập. Đáp án và tiến độ được giữ riêng.</p>
        <input ref={address} aria-label="Liên kết luyện tập" readOnly value={url} onFocus={e=>e.target.select()}/>
        <button type="button" className="bip-button quiet" onClick={copy}>Sao chép liên kết</button>
        <p role="status" className="fine-print">{result}</p>
      </section>
      <section>
        <p>Phóng to chữ và mở rộng bàn chơi. Nhấn Esc để thoát.</p>
        <button type="button" className="bip-button primary" onClick={()=>{setProject(!project);dialog.current?.close()}}>
          {project ? "Thoát trình chiếu" : "Bật trình chiếu"}
        </button>
      </section>
    </dialog>
  </>;
}
