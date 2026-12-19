import { useId, useRef, useState, type PointerEvent, type ReactNode } from "react";
import "./direct.css";
import "./transport.css";

export type Playback = {
  position:number; last:number; jump:(index:number)=>void; toggle:()=>void;
  speed:number; setSpeed:(speed:number)=>void; playing:boolean; reset?:()=>void; disabled?:boolean; playLabel?:string; compare?:boolean; stepTitle?:(step:number)=>string;
};

export function Timeline({position,last,jump,toggle,speed,setSpeed,playing,reset,disabled,playLabel,compare,stepTitle}:Playback) {
  const help=useId();
  const [preview,peek]=useState<number|null>(null);
  const drag=useRef<number|null>(null);
  const label=playLabel??(playing?"Tạm dừng":position===last?"Chạy lại":compare?"Chạy cùng lúc":"Chạy");
  const ratio=position/(last||1);
  const locked=disabled||!last;
  function cancel(){
    if(drag.current!==null&&!locked)jump(Math.min(last,drag.current));
    drag.current=null;
    peek(null);
  }
  const hovered = preview !== null && !locked;
  const caption = stepTitle?.(hovered ? Math.min(preview,last) : position);
  return <div className="vt-time" role="group" aria-label="Điều khiển mô phỏng" data-playing={playing}
    onKeyDown={e=>{
      if(locked||e.altKey||e.ctrlKey||e.metaKey||e.nativeEvent.isComposing)return;
      const target=e.target as HTMLElement;
      if(target.closest(".vt-more"))return;
      peek(null);
      if(e.key==="Escape"&&drag.current!==null){
        e.preventDefault();e.stopPropagation();cancel();return;
      }
      if(e.key===" "&&target.matches("input")){
        e.preventDefault();if(!e.repeat)toggle();return;
      }
      // Native range handles its own step keys. Keep the same shortcuts
      // accessible after pressing Play without stealing select navigation.
      if(!target.matches("button"))return;
      const next=e.key==="ArrowLeft"?position-1:e.key==="ArrowRight"?position+1:
        e.key==="Home"?0:e.key==="End"?last:null;
      if(next===null)return;
      e.preventDefault();
      const step=Math.max(0,Math.min(last,next));
      if(target.matches(".vt-step")&&(step===0||step===last))
        e.currentTarget.querySelector<HTMLInputElement>("input")?.focus({preventScroll:true});
      jump(step);
    }}>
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
      <span><b>Bước {position} / {last}</b><small data-preview={hovered} title={caption}>
        {hovered?"Tới "+Math.min(preview,last)+(caption?" · "+caption:""):caption && position!==0 ? caption : playing?"Đang chạy":position===last&&last?"Hoàn tất":"Kéo để tua"}
      </small></span>
      <span className="vt-rail">
        <i aria-hidden="true" style={{backgroundSize:100/Math.min(36,Math.max(1,last))+"% 100%, 100% 100%",backgroundImage:"linear-gradient(90deg,transparent calc(100% - 2px),var(--well) 0),linear-gradient(90deg,var(--action) "+ratio*100+"%,var(--outline) 0)"}}/>
        {preview!==null&&!locked&&<span aria-hidden="true" className="vt-preview-step"><span style={{left:100*Math.min(preview,last)/last+"%"}}/></span>}
        <input type="range" disabled={locked} aria-label="Tua mô phỏng" aria-valuetext={`Bước ${position} trên ${last}`} aria-describedby={help} min={0} max={last} value={position} onChange={e=>jump(+e.target.value)}
          onPointerMove={e=>{
            if(e.pointerType!=="mouse"||e.buttons||locked)return;
            const box=e.currentTarget.getBoundingClientRect();
            const x=(e.clientX-box.left-9)/Math.max(1,box.width-18);
            peek(Math.round(last*Math.min(1,Math.max(0,x))));
          }}
          onPointerDown={e=>{
            if(!e.isPrimary||e.button!==0)return;
            peek(null);drag.current=position;
            if(playing)jump(position);
          }}
          onPointerLeave={()=>peek(null)}
          onPointerUp={()=>{drag.current=null}}
          onPointerCancel={cancel}
          onLostPointerCapture={()=>{drag.current=null}}
          onBlur={()=>{drag.current=null;peek(null)}}/>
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
    <small id={help} hidden>← → đổi bước, Home và End về đầu hoặc tới cuối, phím cách chạy hoặc tạm dừng.</small>
  </div>;
}

// Horizontal motion scrubs the trace. Vertical gestures remain page scrolling.
export function Scrub({children,step,last,jump}:{children:ReactNode;step:number;last:number;jump:(n:number)=>void}) {
  const start=useRef<{id:number;x:number;y:number;n:number;at:number}|null>(null);
  function move(e:PointerEvent<HTMLDivElement>){
    const a=start.current;
    if(!a||a.id!==e.pointerId)return;
    if(!e.currentTarget.dataset.scrubbing){
      const dx=Math.abs(e.clientX-a.x),dy=Math.abs(e.clientY-a.y);
      if(dx<6||dx<=dy)return;
      e.currentTarget.dataset.scrubbing="true";
    }
    const w=e.currentTarget.clientWidth;
    const n=Math.round((e.clientX-a.x)/Math.max(8,Math.min(52,w/(last||1))));
    const next=Math.max(0,Math.min(last,a.n+n));
    if(next===a.at)return;
    a.at=next;
    jump(next);
  }
  return <div className="vt-scrub" onPointerDown={e=>{
    if(!e.isPrimary||e.button!==0||(e.target as Element).closest("a,input,button,select,[role=button],.vt-target,[draggable=true]"))return;
    start.current={id:e.pointerId,x:e.clientX,y:e.clientY,n:step,at:step};
    e.currentTarget.setPointerCapture(e.pointerId);

  }} onPointerMove={move} onPointerCancel={e=>{
    const a=start.current;
    if(a?.id===e.pointerId&&a.at!==a.n)jump(Math.min(a.n,last));
  }} onLostPointerCapture={e=>{
    if(start.current?.id===e.pointerId){start.current=null;delete e.currentTarget.dataset.scrubbing}
  }}>
    {children}
    <small className="vt-swipe">↔ Vuốt ngang để tua</small>
  </div>;
}
