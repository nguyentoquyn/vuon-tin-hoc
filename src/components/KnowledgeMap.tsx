import {useEffect,useRef,useState} from "react";
import {nextKnowledgeNode,nodes,type KnowledgeNode} from "../lib/knowledgeNodes";
import {evaluate,placementKey,questions,validAnswers} from "../lib/placement";
import ClinicBip from "./ClinicBip";
import "./knowledge-map.css";

const find=(id:string)=>nodes.find(n=>n.id===id)!;
const x=(n:KnowledgeNode)=>110+220*n.col;
const y=(n:KnowledgeNode)=>78+150*n.row;
const height=156+150*Math.max(...nodes.map(n=>n.row));
const symbols=["x","?","↻","[ ]","ƒ"];
const edges=nodes.flatMap(child=>child.parents.map(id=>({parent:find(id),child})));
function route(n:KnowledgeNode,ids=new Set<string>()){
  if(!ids.has(n.id)){
    ids.add(n.id);
    for(const id of n.parents)route(find(id),ids);
  }
  return ids;
}
function curve(a:KnowledgeNode,b:KnowledgeNode){
  const mid=(y(a)+y(b))/2;
  return `M${x(a)} ${y(a)} C${x(a)} ${mid} ${x(b)} ${mid} ${x(b)} ${y(b)}`;
}
function readProgress(){
  const done=new Set<string>();
  let answers:string[]=[];
  let blocked=false;
  try{
    for(const node of nodes)if(localStorage.getItem("vt-path:lesson:"+node.slug)==="done")done.add(node.id);
    const saved=JSON.parse(localStorage.getItem(placementKey)??"[]");
    if(validAnswers(saved))answers=saved;
  }catch{blocked=true}
  const scores=answers.length===questions.length?evaluate(answers):null;
  return {done,scores,blocked,partial:answers.length>0&&!scores};
}

export default function KnowledgeMap(){
  const [progress,setProgress]=useState<ReturnType<typeof readProgress>>();
  const [selected,select]=useState(nodes[0]);
  const [cursor,setCursor]=useState(nodes[0]);
  const [zoom,setZoom]=useState(100);
  const view=useRef<HTMLDivElement>(null);
  const drag=useRef<{x:number,y:number,left:number,top:number}|undefined>(undefined);
  const [list,setList]=useState(false);
  const path=route(selected);
  const [goal,setGoal]=useState("");
  const suggested=progress?nextKnowledgeNode(progress.done,progress.scores,goal||undefined):undefined;
  const nextPath=suggested?route(suggested):new Set<string>();
  const done=progress?.done;
  const scores=progress?.scores;
  const children=nodes.filter(n=>n.parents.includes(selected.id));
  const score=(node:KnowledgeNode)=>scores?.[nodes.indexOf(node)]?.score;
  function center(n:KnowledgeNode,scale=zoom){
    requestAnimationFrame(()=>{
      const el=view.current;
      if(el)el.scrollTo({left:x(n)*scale/100-el.clientWidth/2,top:y(n)*scale/100-el.clientHeight/2});
    });
  }
  function visit(n:KnowledgeNode,focus=true){
    setCursor(n);
    select(n);
    const url=new URL(location.href);
    url.hash=n.id;
    history.replaceState(history.state,"",url);
    if(!list)center(n);
    requestAnimationFrame(()=>{
      const el=document.querySelector<HTMLElement>('.km [data-id="'+n.id+'"]');
      if(focus)el?.focus({preventScroll:true});
      if(list&&focus)el?.scrollIntoView({block:"nearest"});
    });
  }
  useEffect(()=>{
    const state=readProgress();
    setProgress(state);
    const requested=new URL(location.href).searchParams.get("dich");
    const id=nodes.find(n=>n.id===requested)?.id;
    setGoal(id??"");
    const target=nodes.find(n=>"#"+n.id===location.hash)??nextKnowledgeNode(state.done,state.scores,id)??nodes.find(n=>n.id===id)??nodes[0];
    setCursor(target);select(target);center(target,100);
    function sync(){setProgress(readProgress())}
    window.addEventListener("storage",sync);
    window.addEventListener("pageshow",sync);
    return ()=>{window.removeEventListener("storage",sync);window.removeEventListener("pageshow",sync)};
  },[]);
  function resize(value:number){setZoom(value);center(selected,value)}
  function navigate(event:React.KeyboardEvent<HTMLButtonElement>,from:KnowledgeNode){
    if(event.altKey||event.metaKey||event.ctrlKey||event.shiftKey)return;
    const direction=["ArrowUp","ArrowRight","ArrowDown","ArrowLeft"].indexOf(event.key);
    if(direction<0)return;
    event.preventDefault();
    const horizontal=direction%2===1;
    const axis=horizontal?"col":"row";
    const sign=direction===1||direction===2?1:-1;
    const distance=(n:KnowledgeNode)=>Math.abs(n.row-from.row)*4+Math.abs(n.col-from.col);
    const target=nodes.filter(n=>(n[axis]-from[axis])*sign>0&&(!horizontal||n.row===from.row))
      .sort((a,b)=>distance(a)-distance(b))[0];
    if(target){
      const button=view.current?.querySelector<HTMLButtonElement>('[data-id="'+target.id+'"]');
      button?.focus({preventScroll:true});
      button?.scrollIntoView({block:"nearest",inline:"nearest"});
    }
  }
  function status(n:KnowledgeNode){
    const mark=score(n);
    if(done?.has(n.id))return "✓ Đã hiểu";
    if(mark===3)return "★ 3/3 đầu vào";
    if(mark!==undefined)return "Ôn thêm · "+mark+"/3";
    return "Chưa học";
  }
  return <div className="km">
    <header><div><small>PYTHON · THUẬT TOÁN</small><h1>Bản đồ kiến thức</h1></div>
      <div className="km-meter"><b>{done?.size??0}/{nodes.length} bài đã hiểu</b><progress aria-label="Bài đã hiểu" max={nodes.length} value={done?.size??0}/></div>
    </header>
    <div className="km-coach">
      <ClinicBip pose={done?.size===nodes.length?"celebrate":done?.has(selected.id)?"badge":selected===suggested?"hint":"point"} signal={selected.id}/>
      <div>
        <label className="km-goal">Mục tiêu
          <select value={goal} onChange={e=>{
            const id=e.target.value;
            setGoal(id);
            const url=new URL(location.href);
            if(id)url.searchParams.set("dich",id);else url.searchParams.delete("dich");
            history.replaceState(history.state,"",url);
            if(progress)visit(nextKnowledgeNode(progress.done,progress.scores,id||undefined)??find(id || selected.id),false);
          }}>
            <option value="">Toàn bản đồ</option>
            {nodes.map(n=><option key={n.id} value={n.id}>{n.title}</option>)}
          </select>
        </label>
        <div role="status">{progress?.blocked?"Chưa đọc được tiến độ trên thiết bị. ":null}
          {suggested?<>{scores?"Theo điểm đầu vào và tiến độ, Bíp gợi ý":"Bíp gợi ý học tiếp"}
            <button onClick={()=>visit(suggested)}>{suggested.title} ↗</button></>
            :progress&&(goal?"Đã đạt mục tiêu. Bạn có thể chọn nhánh khác.":"Đã hoàn thành mọi nhánh!")}
        </div>
      </div>
      <a href="/danh-gia/">{scores?"Xem kết quả":progress?.partial?"Làm tiếp đánh giá":"Đánh giá đầu vào"} →</a>
    </div>
    <div className="km-grid">
      <section className="km-board" aria-label="Khám phá kiến thức">
        <div className="km-tools">
          <button aria-pressed={list} onClick={()=>{setList(!list);if(list)center(selected);else requestAnimationFrame(()=>document.querySelector(".km-list [aria-pressed=true]")?.scrollIntoView({block:"nearest"}))}}>{list?"Bản đồ":"Danh sách"}</button>
          {!list&&<>
            <button aria-label="Thu nhỏ" disabled={zoom<=70} onClick={()=>resize(zoom-15)}>−</button>
            <button aria-label={zoom+"% · Đặt lại thu phóng"} onClick={()=>resize(100)}>{zoom}%</button>
            <button aria-label="Phóng to" disabled={zoom>=145} onClick={()=>resize(zoom+15)}>+</button>
          </>}
        </div>
        {list?<div className="km-list">{nodes.map(n=><button key={n.id} data-id={n.id} data-next={suggested===n} aria-pressed={selected===n} onClick={()=>visit(n)}>
          <span>{n.title}{n.parents.length>0&&<small style={{display:"block"}}>Học trước · {n.parents.map(id=>find(id).title).join(", ")}</small>}</span><small>{suggested===n?"Bíp gợi ý · ":""}{status(n)}</small></button>)}</div>:
        <div className="km-view" ref={view} role="region" aria-label="Bản đồ bài học" aria-describedby="km-guide"
          onPointerDown={e=>{
            if(e.pointerType!=="mouse"||e.button!==0||(e.target as Element).closest("button"))return;
            const el=e.currentTarget;
            drag.current={x:e.clientX,y:e.clientY,left:el.scrollLeft,top:el.scrollTop};
            el.setPointerCapture(e.pointerId);
          }}
          onPointerMove={e=>{
            const d=drag.current;
            if(d&&e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.scrollTo(d.left+d.x-e.clientX,d.top+d.y-e.clientY);
          }}
          onLostPointerCapture={()=>drag.current=undefined}>
          <div className="km-world" style={{width:660*zoom/100,height:height*zoom/100,fontSize:zoom/100+"rem"}}>
            <svg aria-hidden="true" viewBox={"0 0 660 "+height}>
              {edges.map(({parent,child})=><path key={parent.id+":"+child.id} d={curve(parent,child)}
                className={nextPath.has(child.id)?"next":path.has(child.id)?"lit":done?.has(child.id)?"grown":""}/>)}
            </svg>
            {nodes.map(n=><button key={n.id} className="km-node" data-next={suggested===n} data-id={n.id} data-skill={n.skill}
              tabIndex={cursor===n?0:-1} onFocus={()=>setCursor(n)} onKeyDown={event=>navigate(event,n)}
              aria-pressed={selected===n} data-path={path.has(n.id)} data-done={!!done?.has(n.id)}
              style={{left:x(n)/6.6+"%",top:y(n)*100/height+"%"}} onClick={()=>visit(n)}>
              <i aria-hidden="true">{symbols[n.skill]}</i><strong>{n.title}</strong><small className={n===suggested?"km-next":undefined}>{n===suggested?"➜ Học tiếp":status(n)}</small>
            </button>)}
          </div>
        </div>}
        <small id="km-guide">{list?"Chọn bài để xem chi tiết và mở bài học.":"Kéo bản đồ hoặc dùng phím mũi tên và Enter để chọn bài. Đường sáng nối các bài cần học trước."}</small>
      </section>
      <aside className="km-detail" aria-live="polite">
        <small>{status(selected)}</small>
        <h2>{selected.title}</h2>
        <p>{selected.tip}</p>
        <a className="km-open" href={"/bai-hoc/"+selected.slug+"/"}>{done?.has(selected.id)?"Ôn lại bài":"Mở bài học"} →</a>
        {selected.parents.length>0&&<><h3>Học trước</h3>{selected.parents.map(find).map(n=><button key={n.id} onClick={()=>visit(n)}>{done?.has(n.id)?"✓ ":"↑ "}{n.title}</button>)}</>}
        {children.length>0&&<><h3>Học tiếp</h3>{children.map(n=><button key={n.id} onClick={()=>visit(n)}>↳ {n.title}</button>)}</>}
        <p><a href="/ngoai-tuyen/">Tải bài học để dùng offline</a></p>
      </aside>
    </div>
  </div>
}
