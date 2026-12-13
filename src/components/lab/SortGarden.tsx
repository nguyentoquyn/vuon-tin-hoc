import { useState } from "react";

type Drag={from:number;to:number;start:number;width:number};
export default function SortGarden({values,apply}:{values:number[];apply:(v:string)=>void}){
  const [drag,setDrag]=useState<Drag>();
  const [selected,select]=useState<number>();
  const low=Math.min(0,...values),span=Math.max(1,Math.max(...values)-low);
  function move(from:number,to:number){
    const next=values.slice();
    next.splice(to,0,...next.splice(from,1));
    select(undefined);
    if(from!==to)apply(next.join(", "));
  }
  function tap(i:number){
    if(selected===undefined)select(i);
    else move(selected,i);
  }
  return <div className="vt-sort">
    <strong>Xếp dãy đầu vào {drag && <small> · Cột {drag.from} → {drag.to}</small>}</strong>
    <p>Kéo cột đến vị trí mới hoặc chạm hai cột để di chuyển. Dùng ← → để di chuyển cột bằng bàn phím. Nhấn ▶ để xem thuật toán sắp xếp.</p>
    <div className="vt-sort-field" style={{gridTemplateColumns:"repeat("+values.length+",minmax(34px,1fr))"}}>
      {values.map((v,i)=>{
        const shift=!drag?0:i===drag.from?"var(--column-offset, 0px)":
          drag.from<i&&i<=drag.to?"-100%":drag.to<=i&&i<drag.from?"100%":0;
        return <button key={i} aria-keyshortcuts="ArrowLeft ArrowRight" aria-pressed={selected===i} aria-label={"Cột "+i+", giá trị "+v}
          data-moving={drag?.from===i} style={{transform:"translateX("+shift+")"}}
          onPointerDown={e=>{
            if(!e.isPrimary||e.button!==0)return;
            e.currentTarget.setPointerCapture(e.pointerId);
            const width=e.currentTarget.getBoundingClientRect().width;
            e.currentTarget.style.removeProperty("--column-offset");
            setDrag({start:e.clientX,from:i,to:i,width});
          }}
          onPointerMove={e=>{
            if(!drag||drag.from!==i||!e.currentTarget.hasPointerCapture(e.pointerId))return;
            const w=drag.width;
            const delta=Math.max(-i*w,Math.min((values.length-1-i)*w,e.clientX-drag.start));
            // Only the lifted column moves between slot boundaries.
            e.currentTarget.style.setProperty("--column-offset",delta+"px");
            const to=i+Math.round(delta/w);
            if(to!==drag.to)setDrag({...drag,to});
          }}
          onPointerUp={e=>{
            if(!drag||drag.from!==i||!e.currentTarget.hasPointerCapture(e.pointerId))return;
            const to=Math.max(0,Math.min(values.length-1,i+Math.round((e.clientX-drag.start)/drag.width)));
            if(i===to)tap(i);
            else move(i,to);
            setDrag(undefined);
          }}
          onLostPointerCapture={()=>setDrag(undefined)}
          onClick={e=>{if(e.detail===0)tap(i)}}
          onKeyDown={e=>{
            if(!["ArrowLeft","ArrowRight"].includes(e.key))return;
            e.preventDefault();
            const j=i+(e.key==="ArrowRight"?1:-1);
            if(j<0||j>=values.length)return;
            move(i,j);
            const stage=e.currentTarget.closest(".lab-visual");
            requestAnimationFrame(()=>stage?.querySelectorAll<HTMLButtonElement>(".vt-sort-field button")[j]?.focus());
          }}>
          <b>{v}</b><span style={{height:(12+64*(v-low)/span)+"%"}}/><small>{i}</small>
        </button>
      })}
    </div>
  </div>
}
