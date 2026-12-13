import { useId, useRef, type PointerEvent, type ReactNode } from "react";
import "./direct.css";

export type Playback = {
  position:number; last:number; jump:(index:number)=>void; toggle:()=>void;
  speed:number; setSpeed:(speed:number)=>void; playing:boolean; reset?:()=>void;
};

export function Timeline({position,last,jump,toggle,speed,setSpeed,playing,reset}:Playback) {
  const help = useId();
  const label=playing?"Tạm dừng":position===last?"Chạy lại":"Chạy";
  return <div className="vt-time" role="group" aria-label="Điều khiển mô phỏng">
    <button className="vt-play" aria-label={label} title={label} onClick={toggle} disabled={!last}>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={playing?"M5 4h5v16H5zm9 0h5v16h-5z":position===last?"M12 4a8 8 0 1 1-8 8h3a5 5 0 1 0 5-5v4L5 5l7-5z":"M6 3l15 9-15 9z"}/>
      </svg>
    </button>
    <label className="vt-track">
      <span><b>Bước {position} / {last}</b><small>Kéo để tua</small></span>
      <input type="range" aria-label="Tua mô phỏng" aria-valuetext={`Bước ${position} trên ${last}`} aria-describedby={help} min={0} max={last} value={position} onChange={e=>jump(+e.target.value)}
        style={{backgroundSize:(100*position/(last||1))+"% 5px, 100% 5px"}}/>
    </label>
    <details className="vt-more" onKeyDown={event => {
      if (event.key !== "Escape" || !event.currentTarget.open) return;
      event.preventDefault();
      event.stopPropagation();
      event.currentTarget.open = false;
      event.currentTarget.querySelector("summary")?.focus();
    }}>
      <summary aria-label={`Từng bước và tốc độ, hiện tại ${speed}×`}>{speed}× <span aria-hidden="true">⌄</span></summary>
      <div>
        <button aria-label="Về đầu" onClick={reset??(()=>jump(0))}>Đầu</button>
        <button aria-label="Bước trước" disabled={!position} onClick={()=>jump(position-1)}>←</button>
        <button aria-label="Bước tiếp" disabled={position===last} onClick={()=>jump(position+1)}>→</button>
        <button aria-label="Tới cuối" onClick={()=>jump(last)}>Cuối</button>
        <select aria-label="Tốc độ" value={speed} onChange={e=>setSpeed(+e.target.value)}>
          {[.25,.5,1,1.5,2,3,4].map(n=><option key={n} value={n}>{n}×</option>)}
        </select>
      </div>
      <small id={help} className="vt-keys">Trên thanh tua, dùng ← → để đổi bước, Home và End để về đầu hoặc tới cuối.</small>
    </details>
  </div>;
}

// Horizontal motion scrubs the trace. Vertical gestures remain page scrolling.
export function Scrub({children,step,last,jump}:{children:ReactNode;step:number;last:number;jump:(n:number)=>void}) {
  const start=useRef<{id:number;x:number;n:number}|null>(null);
  function move(e:PointerEvent<HTMLDivElement>){
    const a=start.current;
    if(!a||a.id!==e.pointerId)return;
    const w=e.currentTarget.clientWidth;
    const n=Math.round((e.clientX-a.x)/Math.max(8,Math.min(52,w/(last||1))));
    if(n===0 && step===a.n)return;
    jump(Math.max(0,Math.min(last,a.n+n)));
  }
  return <div className="vt-scrub" onPointerDown={e=>{
    if(!e.isPrimary||e.button!==0||(e.target as Element).closest("a,input,button,select,[role=button],.vt-target,[draggable=true]"))return;
    start.current={id:e.pointerId,x:e.clientX,n:step};
    e.currentTarget.setPointerCapture(e.pointerId);

  }} onPointerMove={move} onLostPointerCapture={()=>start.current=null}>
    {children}
    <small className="vt-swipe">↔ Kéo ngang trên hình để xem từng bước</small>
  </div>;
}
