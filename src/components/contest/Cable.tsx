import { useEffect, useRef, useState, type ReactNode } from "react";
import "./cable.css";

type Gesture={
  id:number;source:HTMLElement;board:HTMLDivElement;
  x:number;y:number;endX:number;endY:number;
  box?:DOMRect;over?:HTMLElement;frame?:number;
};
export default function Cable({children,locked,hint,connect,valid,bin}:{
  children:ReactNode; locked:boolean; hint:string; bin?:boolean;
  connect?:(a:number,b:number)=>void; valid?:(a:number,b:number)=>boolean;
}){
  const held=useRef<Gesture|null>(null),line=useRef<HTMLSpanElement>(null);
  const tip=useRef<HTMLSpanElement>(null);
  const [miss,setMiss]=useState(false);
  const suppress=useRef(false);
  useEffect(()=>()=>{
    const pending=held.current?.frame;
    if(pending!==undefined)cancelAnimationFrame(pending);
  },[]);
  function target(g:Gesture,x:number,y:number){
    const el=document.elementFromPoint(x,y)?.closest<HTMLElement>("[data-dock]");
    if(!el||!g.board.contains(el)||el===g.source)return;
    if(valid&&!valid(Number(g.source.dataset.pin),Number(el.dataset.dock)))return;
    return el;
  }
  function clear(){
    const g=held.current;
    if(g?.frame!==undefined)cancelAnimationFrame(g.frame);
    g?.over?.removeAttribute("data-lit-dock");
    g?.source.removeAttribute("data-pulling");
    if(line.current){line.current.hidden=true;line.current.removeAttribute("data-snap")}
    if(tip.current)tip.current.hidden=true;
    held.current=null;
  }
  // Coalesce fast touch/pen samples. Read the hit target before changing any styles.
  function paint(g:Gesture){
    g.frame=undefined;
    const bar=line.current,marker=tip.current;
    if(held.current!==g||!bar||!marker)return;
    const over=target(g,g.endX,g.endY);
    if(!g.box){
      g.box=g.board.getBoundingClientRect();
      g.source.dataset.pulling="";
      bar.style.left=g.x-g.box.left+"px";
      bar.style.top=g.y-g.box.top+"px";
      bar.hidden=false;
      marker.hidden=false;
    }
    if(over!==g.over){
      g.over?.removeAttribute("data-lit-dock");
      g.over=over;
      if(over)over.dataset.litDock="";
      bar.toggleAttribute("data-snap",!!over);
    }
    const dx=g.endX-g.x,dy=g.endY-g.y;
    bar.style.transform=`rotate(${Math.atan2(dy,dx)}rad) scaleX(${Math.hypot(dx,dy)})`;
    marker.style.transform=`translate3d(${g.endX-g.box.left}px,${g.endY-g.box.top}px,0) translate(-50%,-50%)`;
  }
  return <div className="vt-cable" data-frozen={locked}
    onPointerDownCapture={e=>{
      if(held.current||!e.isPrimary||e.button!==0)return;
      suppress.current=false;
      setMiss(false);
      const source=(e.target as HTMLElement).closest<HTMLElement>("[data-pin]");
      if(!source||locked||source.matches(":disabled"))return;
      source.setPointerCapture(e.pointerId);
      held.current={source,board:e.currentTarget,id:e.pointerId,x:e.clientX,y:e.clientY,endX:e.clientX,endY:e.clientY};
    }}
    onPointerMove={e=>{
      const g=held.current;
      if(!g||g.id!==e.pointerId||locked)return;
      if(!g.box&&g.frame===undefined&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<6)return;
      g.endX=e.clientX;g.endY=e.clientY;
      if(g.frame===undefined)g.frame=requestAnimationFrame(()=>paint(g));
    }}
    onPointerUp={e=>{
      const g=held.current;
      if(!g||g.id!==e.pointerId)return;
      // Always commit against the actual release point, including a flick that
      // finishes before the browser has drawn the first preview.
      if(!g.box&&g.frame===undefined&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<6){
        held.current=null;
        return;
      }
      const dest=target(g,e.clientX,e.clientY);
      clear();
      suppress.current=true;
      if(locked)return;
      if(!dest){setMiss(true);return}
      if(connect)connect(Number(g.source.dataset.pin),Number(dest.dataset.dock));
      else g.source.click();
    }}
    onLostPointerCapture={e=>{if(held.current?.id===e.pointerId)clear()}}
    onPointerCancel={e=>{if(held.current?.id===e.pointerId)clear()}}
    onClickCapture={e=>{if(e.detail&&suppress.current){e.preventDefault();e.stopPropagation();suppress.current=false}}}>
    {children}
    {!locked&&<div className="vt-cable-hint" role="status" data-error={miss} data-dock={bin?1000:undefined}>
      <span><span aria-hidden="true">{miss?"↻ ":"↝ "}</span>
        {miss&&<span className="vt-cable-sr">Thử lại. </span>}{hint}
      </span>
    </div>}
    <span className="vt-cable-wire" aria-hidden="true">
      <span className="vt-cable-line" hidden ref={line}/>
      <span className="vt-cable-end" hidden ref={tip}/>
    </span>
  </div>
}
