import { useId, useRef, type PointerEvent, type ReactNode } from "react";
import "./direct.css";
import "./transport.css";

export type Playback = {
  position:number; last:number; jump:(index:number)=>void; toggle:()=>void;
  speed:number; setSpeed:(speed:number)=>void; playing:boolean; reset?:()=>void; disabled?:boolean; playLabel?:string; compare?:boolean;
};

export function Timeline({position,last,jump,toggle,speed,setSpeed,playing,reset,disabled,playLabel,compare}:Playback) {
  const help=useId();
  const label=playLabel??(playing?"Tạm dừng":position===last?"Chạy lại":compare?"Chạy cùng lúc":"Chạy");
  const ratio=position/(last||1);
  const locked=disabled||!last;
  return <div className="vt-time" role="group" aria-label="Điều khiển mô phỏng" data-playing={playing}>
    <button type="button" className="vt-play" aria-label={label} title={label} onClick={toggle} disabled={locked}>
      <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeOpacity=".19" strokeWidth="3"/>
        <circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" strokeWidth="3" pathLength="100" strokeDasharray={ratio*100+" 100"} strokeLinecap="round" transform="rotate(-90 24 24)"/>
        <path fill="currentColor" d={playing?"M16 15h6v18h-6zm10 0h6v18h-6z":position===last?"M24 13a11 11 0 1 1-11 11h4a7 7 0 1 0 7-7v5l-8-7 8-7z":"M19 14Q17 13 17 16V32Q17 35 20 34L34 26Q37 24 34 22Z"}/>
      </svg>
    </button>
    {[-1,1].map(d=><button type="button" key={d} className="vt-step" aria-label={d<0?"Bước trước":"Bước tiếp"}
      title={d<0?"Bước trước":"Bước tiếp"} disabled={locked||(d<0?!position:position===last)} onClick={()=>jump(position+d)}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path transform={d<0?"translate(24 0) scale(-1 1)":undefined} d="m6 5 8 7-8 7M19 5v14"/>
      </svg>
    </button>)}
    <label className="vt-track">
      <span><b>Bước {position} / {last}</b><small>{playing?"Đang chạy":position===last&&last?"Hoàn tất":"Kéo để tua"}</small></span>
      <span className="vt-rail">
        <i aria-hidden="true" style={{backgroundSize:100/Math.min(36,Math.max(1,last))+"% 100%, 100% 100%",backgroundImage:"linear-gradient(90deg,transparent calc(100% - 2px),var(--well) 0),linear-gradient(90deg,var(--action) "+ratio*100+"%,var(--outline) 0)"}}/>
        <input type="range" disabled={locked} aria-label="Tua mô phỏng" aria-valuetext={`Bước ${position} trên ${last}`} aria-describedby={help} min={0} max={last} value={position} onChange={e=>jump(+e.target.value)}/>
      </span>
    </label>
    <details className="vt-more" onKeyDown={e=>{
      if(e.key==="Escape"&&e.currentTarget.open){e.stopPropagation();e.preventDefault();e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus()}
    }}>
      <summary aria-label={`Từng bước và tốc độ, hiện tại ${speed}×`}>{speed}× <span aria-hidden="true">⌄</span></summary>
      <div>
        <button type="button" disabled={locked} aria-label="Về đầu" onClick={reset??(()=>jump(0))}>Về đầu</button>
        <button type="button" disabled={locked} aria-label="Tới cuối" onClick={()=>jump(last)}>Tới cuối</button>
        <select aria-label="Tốc độ" value={speed} onChange={e=>setSpeed(+e.target.value)}>
          {[.25,.5,1,1.5,2,3,4,...(compare?[8]:[])].map(n=><option key={n} value={n}>{n}×</option>)}
        </select>
      </div>
    </details>
    <small id={help} hidden>Trên thanh tua, dùng ← → để đổi bước, Home và End để về đầu hoặc tới cuối.</small>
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
    e.currentTarget.dataset.scrubbing="true";
    start.current={id:e.pointerId,x:e.clientX,n:step};
    e.currentTarget.setPointerCapture(e.pointerId);

  }} onPointerMove={move} onLostPointerCapture={e=>{start.current=null;delete e.currentTarget.dataset.scrubbing}}>
    {children}
    <small className="vt-swipe">↔ Vuốt ngang để tua</small>
  </div>;
}
