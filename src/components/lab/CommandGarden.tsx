import { useRef, useState, type PointerEvent } from "react";
import { defaults, simulate, type Run } from "../../lib/lab";
import { Timeline, type Playback } from "./Timeline";

const names:Record<string,string>={F:"Tiến",T:"Trái",P:"Phải"};
const icons:Record<string,string>={F:"↑",T:"↶",P:"↷"};
const directions=["Đông","Nam","Tây","Bắc"];
const face=(angle:number)=>((angle/90)%4+4)%4;
const cell=(v:number)=>v*60+30;
const trace=(moves:string)=>simulate("grid",{...defaults,moves});
type Drag={id:number;from:number;cmd:string;x:number;y:number;to:number;trash:boolean};
type Walk={id:number;prefix:string;draft:string};

export default function CommandGarden({moves,run,controls,apply,hidden}:{
  moves:string;run:Run;controls:Playback;apply:(moves:string,index:number)=>void;hidden:boolean
}){
  const [undo,save]=useState<{moves:string;step:number}[]>([]);
  const [drag,setDrag]=useState<Drag>();
  const [walk,setWalk]=useState<Walk>();
  const [notice,tell]=useState("");
  const origin=useRef<{x:number;y:number;from:number;cmd:string;id:number}|null>(null);
  const list=useRef<HTMLDivElement>(null);
  const {position,jump}=controls;
  const showing=walk?trace(walk.draft):run;
  const frames=showing.frames;
  const index=walk?frames.length-1:position;
  const frame=frames[index],point=frame.point!;
  const path=frames.map(f=>cell(f.point!.x)+","+cell(f.point!.y));
  const collision=frames.at(-1)?.output==="Dừng ở biên";
  const finished=index===frames.length-1;
  const prefix=moves.slice(0,Math.min(position,run.frames.length-2));
  const current=walk?.draft??moves;

  function commit(next:string,step=next.length+1){
    if(next.length>40){tell("Đã đủ 40 lệnh. Hãy bỏ bớt một thẻ.");return}
    if(next===moves)return;
    save(old=>[...old.slice(-19),{moves,step:position}]);
    tell("");
    apply(next,hidden?0:Math.min(step,trace(next).frames.length-1));
  }
  function extend(draft:string,x:number,y:number){
    const p=trace(draft).frames.at(-1)!.point!;
    const dx=x-p.x,dy=y-p.y;
    if(Math.abs(dx)+Math.abs(dy)!==1)return draft;
    const target=dx>0?0:dy>0?1:dx<0?2:3;
    const next=draft+["","P","PP","T"][(target-face(p.heading)+4)%4]+"F";
    if(next.length>40){tell("Đã đủ 40 lệnh.");return draft}
    return next;
  }
  function mapMove(e:PointerEvent<HTMLDivElement>){
    if(!walk||walk.id!==e.pointerId)return;
    const box=e.currentTarget.parentElement!.getBoundingClientRect();
    const x=Math.floor(5*(e.clientX-box.left)/box.width),y=Math.floor(5*(e.clientY-box.top)/box.height);
    if(x<0||x>4||y<0||y>4)return;
    const prev=trace(walk.draft).frames.at(-1)!.point!;
    if(x!==prev.x&&y!==prev.y)return;
    let draft=walk.draft;
    for(let i=1;i<=Math.abs(x-prev.x)+Math.abs(y-prev.y);i++){
      draft=extend(draft,prev.x+Math.sign(x-prev.x)*i,prev.y+Math.sign(y-prev.y)*i);
    }
    if(draft!==walk.draft)setWalk({...walk,draft});
  }
  function cardDown(e:PointerEvent<HTMLButtonElement>,from:number,cmd:string){
    if(!e.isPrimary||e.button!==0)return;
    jump(position);
    origin.current={x:e.clientX,y:e.clientY,from,cmd,id:e.pointerId};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function cardMove(e:PointerEvent<HTMLButtonElement>){
    const a=origin.current;
    if(!a||a.id!==e.pointerId||!list.current)return;
    const x=e.clientX,y=e.clientY;
    if(!drag&&Math.hypot(a.x-x,a.y-y)<5)return;
    const box=list.current.getBoundingClientRect();
    let to=-1;
    if(x>=box.left-6&&x<=box.right+6&&y>=box.top-8&&y<=box.bottom+8){
      to=moves.length;
      for(const [i,tile] of [...list.current.querySelectorAll("button")].entries()){
        const r=tile.getBoundingClientRect();
        if(y<r.top || (y<=r.bottom && x<r.left+r.width/2)){to=i;break}
      }
    }
    setDrag({...a,x,y,to,trash:!!document.elementFromPoint(x,y)?.closest(".vg-bin")});
  }
  function cardUp(e:PointerEvent<HTMLButtonElement>){
    const a=origin.current;
    if(!a||a.id!==e.pointerId)return;
    origin.current=null;
    setDrag(undefined);
    if(!drag){activate(a.from,a.cmd);return}
    const items=[...moves];
    if(a.from>=0)items.splice(a.from,1);
    if(drag.trash&&a.from>=0){commit(items.join(""));return}
    if(drag.to<0)return;
    const at=drag.to-(a.from>=0&&a.from<drag.to?1:0);
    items.splice(at,0,a.cmd);
    commit(items.join(""),at+1);
  }
  function activate(i:number,cmd:string){
    if(i<0)commit(moves+cmd);
    else jump(Math.min(i+1,controls.last));
  }
  function tile(cmd:string,i:number){
    const title=names[cmd];
    return <button key={i<0?cmd:i} type="button" data-cmd={cmd}
      aria-label={i<0?"Thêm "+title:"Lệnh "+(i+1)+" "+title}
      aria-current={i>=0&&frame.line===i+1?"step":undefined}
      data-before={drag?.to===i&&i>=0} data-lifted={drag?.from===i&&drag?.cmd===cmd}
      data-blocked={collision&&i>=frames.length-2&&!hidden}
      onPointerDown={e=>cardDown(e,i,cmd)} onPointerMove={cardMove} onPointerUp={cardUp}
      onLostPointerCapture={()=>{origin.current=null;setDrag(undefined)}}
      onClick={e=>{if(e.detail===0)activate(i,cmd)}}
      onKeyDown={e=>{
        if(i<0)return;
        if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault();commit(moves.slice(0,i)+moves.slice(i+1))}
        if(e.altKey&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){
          e.preventDefault();
          const to=i+(e.key==="ArrowLeft"?-1:1);
          if(to<0||to>=moves.length)return;
          const next=[...moves];next.splice(i,1);next.splice(to,0,cmd);commit(next.join(""),to+1);
          list.current?.querySelectorAll("button")[to].focus();
        }
      }}>
      {i>=0&&<small>{i+1}</small>}<b aria-hidden="true">{icons[cmd]}</b>{title}
    </button>
  }
  return <section className="vg-garden">
    <div className="vg-work">
      <div className="vg-map">
        <div className="vg-read"><b>{hidden?"Vườn của Bíp":"Kéo Bíp để vẽ"}</b><span>{hidden&&finished?"Đang ẩn": "("+point.x+", "+point.y+") · "+directions[face(point.heading)]}</span></div>
        {hidden&&finished?<div className="vg-mask">Bíp dừng ở ô nào?</div>:
        <div className="vg-board">
        <svg viewBox="0 0 300 300" role="img" aria-label="Bản đồ 5 hàng 5 cột">
          {Array.from({length:25},(_,i)=>{
            const x=i%5,y=Math.floor(i/5);
            const near=Math.abs(point.x-x)+Math.abs(point.y-y)===1;
            return <g key={i} transform={"translate("+x*60+" "+y*60+")"}>
              <rect x="2" y="2" width="56" height="56" rx="13" className="vg-cell" data-near={near&&!hidden}
                onClick={()=>{if(!hidden&&near)commit(extend(prefix,x,y))}}/>
              <g pointerEvents="none" fill="currentColor" opacity=".48" fontSize="10">
                {!x&&<text x="5" y="34">{y}</text>}{!y&&<text x="27" y="12">{x}</text>}
                {[4,10,21].includes(i)&&<path d="M30 37Q17 34 19 23Q30 23 30 37Q30 21 42 20Q42 34 30 37"/>}
              </g>
            </g>
          })}
          <g fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none">
            {!hidden&&<polyline points={path.join(" ")} stroke="var(--accent)" strokeDasharray="2 9" strokeWidth="4" opacity=".55"/>}
            <polyline points={path.slice(0,index+1).join(" ")} stroke="var(--accent)" strokeWidth="6"/>
            <circle cx="150" cy="210" r="7" stroke="var(--accent)" fill="var(--paper)" strokeWidth="4"/>
          </g>
          <g className="vg-bip" data-walking={!!walk} style={{transform:"translate("+cell(point.x)+"px,"+cell(point.y)+"px)"}}
            pointerEvents="none">
            <circle r="29" fill="transparent"/>
            <ellipse cy="15" rx="19" ry="6" fill="#061429" opacity=".35"/>
            <path d="M-21 -6Q-21 -17 -10 -17H10Q21 -17 21 -6V7Q21 17 10 17H-10Q-21 17 -21 7Z" fill="#ffbf53" stroke="#152339" strokeWidth="2.5"/>
            <rect x="-16" y="-11" width="32" height="21" rx="8" fill="#14263a"/>
            <path d="M-8 -4v5M8 -4v5M-3 4q3 3 6 0" stroke="#87ffe1" strokeLinecap="round" strokeWidth="3" fill="none"/>
            <path d="M19 -8L31 0 19 8Z" fill="#ffe28d" stroke="#152339" strokeWidth="2" style={{transform:"rotate("+point.heading+"deg)"}}/>
          </g>
        </svg>
        {!hidden&&<div className="vg-handle" title="Kéo Bíp để vẽ đường" style={{left:point.x*20+"%",top:point.y*20+"%"}}
          onPointerDown={e=>{
            if(!e.isPrimary||e.button!==0)return;
            jump(position);tell("");
            e.currentTarget.setPointerCapture(e.pointerId);
            setWalk({id:e.pointerId,prefix,draft:prefix});
          }}
          onPointerMove={mapMove} onLostPointerCapture={()=>setWalk(undefined)}
          onPointerUp={e=>{
            if(walk?.id!==e.pointerId)return;
            if(walk.draft!==walk.prefix)commit(walk.draft);
            setWalk(undefined);
          }}/>}
        </div>}
        <Timeline {...controls}/>
      </div>
      <div className="vg-program">
        <div className="vg-read"><b>Xếp đường đi</b><small>{current.length} / 40</small></div>
        <p>{hidden?"Kéo thẻ để xếp lệnh. Mở kết quả để vẽ đường.":"Kéo Bíp qua từng ô để vẽ lại từ bước này. Hoặc kéo thẻ vào dãy lệnh."}</p>
        <div className="vg-palette">{["F","T","P"].map(c=>tile(c,-1))}</div>
        <div className="vg-list" ref={list} data-end={drag?.to===moves.length} aria-label="Dãy lệnh">
          {[...current].map(tile)}
          {!current&&<small>Thả lệnh đầu tiên vào đây</small>}
        </div>
        <div className="vg-revise">
          <button disabled={!undo.length} onClick={()=>{const prev=undo.at(-1)!;save(undo.slice(0,-1));apply(prev.moves,prev.step);tell("")}}>↶ Hoàn tác</button>
          <button disabled={!moves} onClick={()=>commit("")}>Xóa dãy</button>
          <span className="vg-bin" data-trash={drag?.trash}>Thả để xóa</span>
        </div>
        <div className="vg-note" role="status">{notice||(hidden&&finished?"Kết quả đang ẩn":<><b>{frame.title}</b> {frame.explanation}</>)}</div>
      </div>
    </div>
    {drag&&<div className="vg-ghost" data-cmd={drag.cmd} style={{left:drag.x,top:drag.y}}>{icons[drag.cmd]} {names[drag.cmd]}</div>}
  </section>
}
