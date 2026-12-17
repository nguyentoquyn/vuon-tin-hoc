import {useId, useEffect, useRef, useState, type PointerEvent, type KeyboardEvent} from "react";
import type {Graph} from "../../lib/experiment";
import "./graph-editor.css";

type Point=Graph["nodes"][number];
type Edge=Graph["edges"][number];
type Drag={graph:Graph; index:number; pointer:number; start:Point; moved:boolean};
const name=(i:number)=>String.fromCharCode(65+i);
const pair=(e:Edge)=>name(e.a)+" – "+name(e.b);
const clamp=({x,y}:Point)=>({x:Math.round(Math.max(22,Math.min(338,x))),y:Math.round(Math.max(22,Math.min(198,y)))});
const distance=(a:Point,b:Point)=>Math.hypot(a.x-b.x,a.y-b.y);

export default function GraphEditor({graph,onChange}:{graph:Graph;onChange:(g:Graph)=>void}){
  const hint=useId();
  const {nodes,edges}=graph;
  const drag=useRef<Drag|null>(null);
  const [preview,move]=useState<{graph:Graph,index:number,point:Point}>();
  const [selected,pick]=useState<number>();
  const [chosen,choose]=useState<Edge>();
  const [weight,setWeight]=useState("1");
  const [notice,tell]=useState("");
  const first=selected!==undefined && nodes[selected]?selected:undefined;
  const edge=chosen && edges.includes(chosen)?chosen:undefined;
  const valid=/^[1-9]\d?$/.test(weight);
  const points=nodes.map((n,i)=>preview?.graph===graph && preview.index===i?preview.point:n);
  const free=(p:Point,skip=-1)=>nodes.every((n,i)=>i===skip || distance(n,p)>=43);

  function cancel(){drag.current=null;move(undefined)}
  useEffect(()=>{
    const escape=(e:globalThis.KeyboardEvent)=>{if(e.key==="Escape")cancel()};
    window.addEventListener("keydown",escape);
    window.addEventListener("resize",cancel);
    window.addEventListener("blur",cancel);
    return ()=>{
      window.removeEventListener("keydown",escape);
      window.removeEventListener("resize",cancel);
      window.removeEventListener("blur",cancel);
    };
  },[]);
  function reset(){
    cancel();
    pick(undefined);choose(undefined);tell("");
  }
  function commit(next:Graph,message:string){
    reset();tell(message);onChange(next);
  }
  function add(p?:Point){
    if(nodes.length>=9){tell("Đã đủ 9 đỉnh. Chọn một đỉnh để xóa.");return}
    if(!p){
      const slots=Array.from({length:18},(_,i)=>({x:30+60*(i%6),y:40+70*Math.floor(i/6)}));
      p=slots.find(point=>free(point));
    }
    if(!p || !free(p)){tell("Chọn khoảng trống xa các đỉnh hơn nhé.");return}
    commit({...graph,nodes:[...nodes,p]},"Đã thêm đỉnh "+name(nodes.length)+".");
  }
  function edit(e:Edge){
    reset();choose(e);setWeight(String(e.w));
  }
  function select(i:number){
    if(first===undefined || first===i){
      reset();pick(first===i?undefined:i);return;
    }
    const existing=edges.find(e=>e.a===first && e.b===i || e.a===i && e.b===first);
    if(existing){edit(existing);return}
    if(!valid){tell("Nhập trọng số nguyên từ 1 đến 99.");return}
    const next={a:Math.min(i,first),b:Math.max(i,first),w:Number(weight)};
    commit({...graph,edges:[...edges,next]},"Đã nối "+pair(next)+".");
  }
  function remove(i:number){
    const remap=(v:number)=>v>i?v-1:v;
    commit({nodes:nodes.filter((_,k)=>i!==k),edges:edges.filter(e=>e.a!==i && e.b!==i)
      .map(e=>({...e,a:remap(e.a),b:remap(e.b)}))},"Đã xóa đỉnh "+name(i)+" và đặt lại tên các đỉnh còn lại.");
  }
  function position(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM()!;
    return new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  }
  function start(e:PointerEvent<SVGSVGElement>){
    if(!e.isPrimary || e.button!==0)return;
    const target=e.target as Element;
    if(target.closest("[data-edge]"))return;
    const index=Number(target.closest("[data-node]")?.getAttribute("data-node")??-1);
    drag.current={graph,index,pointer:e.pointerId,start:position(e),moved:false};
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function update(e:PointerEvent<SVGSVGElement>,finish=false){
    const d=drag.current;
    if(!d || d.pointer!==e.pointerId || d.graph!==graph)return;
    const pos=position(e);
    if(distance(pos,d.start)>4)d.moved=true;
    const i=d.index;
    if(finish){drag.current=null;move(undefined)}
    if(i<0 || !d.moved){
      if(finish && !d.moved)i<0?add(clamp(pos)):select(i);
      return;
    }
    const point=clamp({x:nodes[i].x+pos.x-d.start.x,y:nodes[i].y+pos.y-d.start.y});
    if(!finish){move({graph,index:i,point});return}
    if(!free(point,i)){tell("Hai đỉnh quá gần nhau. Thử kéo ra xa hơn.");return}
    onChange({...graph,nodes:nodes.map((n,k)=>k===i?point:n)});
  }
  function key(e:KeyboardEvent,activate:()=>void,i?:number){
    if(e.key==="Enter" || e.key===" "){e.preventDefault();if(!e.repeat)activate()}
    if(i===undefined || !["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key))return;
    e.preventDefault();
    const p=clamp({x:nodes[i].x+(e.key==="ArrowLeft"?-8:e.key==="ArrowRight"?8:0),
      y:nodes[i].y+(e.key==="ArrowUp"?-8:e.key==="ArrowDown"?8:0)});
    if(free(p,i))onChange({...graph,nodes:nodes.map((n,k)=>k===i?p:n)});
  }

  return <section className="vt-draw" aria-label="Vẽ đồ thị vô hướng" onKeyDown={e=>{if(e.key==="Escape")reset()}}>
    <div className="draw-tools">
      <strong>{nodes.length}/9 đỉnh · {edges.length} cạnh</strong>
      <button type="button" disabled={nodes.length>=9} onClick={()=>add()}>＋ Thêm đỉnh</button>
      <button type="button" disabled={!nodes.length} onClick={()=>{if(confirm("Xóa tất cả các đỉnh và cạnh?"))commit({nodes:[],edges:[]},"Chạm vào bảng để thêm đỉnh A.")}}>Xóa hết</button>
    </div>
    <p id={hint}>Chạm khoảng trống để thêm đỉnh. Kéo để di chuyển hoặc dùng phím mũi tên. Chọn hai đỉnh để nối, chạm trọng số để sửa cạnh. Bắt đầu từ A.</p>
    <svg viewBox="0 0 360 220" role="group" aria-label="Bảng vẽ đồ thị" aria-describedby={hint}
      onPointerDown={start} onPointerMove={e=>update(e)} onPointerUp={e=>update(e,true)}
      onPointerCancel={cancel}
      onLostPointerCapture={e=>{if(drag.current?.pointer===e.pointerId){drag.current=null;move(undefined)}}}>
      {preview?.graph===graph&&nodes[preview.index]&&<circle cx={nodes[preview.index].x} cy={nodes[preview.index].y} r="17"
        stroke="var(--muted)" strokeDasharray="4 3" fill="none" pointerEvents="none" aria-hidden="true"/>}
      {edges.map((e,k)=><line key={k} x1={points[e.a].x} y1={points[e.a].y} x2={points[e.b].x} y2={points[e.b].y}
        className={e===edge?"is-edge":""}/>)}
      {edges.map((e,k)=><g data-edge="" key={k} transform={"translate("+((points[e.a].x+points[e.b].x)/2)+" "+((points[e.a].y+points[e.b].y)/2)+")"}
        onClick={()=>edit(e)} tabIndex={0} role="button" aria-pressed={edge===e}
        aria-label={"Cạnh "+pair(e)+", trọng số "+e.w} onKeyDown={event=>key(event,()=>edit(e))}>
        <circle r="15" className="draw-hit"/><rect x="-13" y="-10" width="26" height="20" rx="7"/><text y="1">{e.w}</text>
      </g>)}
      {points.map(({x,y},i)=><g key={i} data-node={i} transform={"translate("+x+" "+y+")"} tabIndex={0} role="button"
        aria-label={"Đỉnh "+name(i)+(i===0?", điểm xuất phát":"")} aria-pressed={first===i}
        onClick={e=>{if(e.detail===0)select(i)}} onKeyDown={e=>key(e,()=>select(i),i)}>
        <circle r="21" className="draw-hit"/><circle r="17" className="draw-dot"/><text y="1">{name(i)}</text>
      </g>)}
    </svg>
    <div className="draw-tools">
      <label>Trọng số <input type="number" min="1" max="99" inputMode="numeric" value={weight}
        onChange={e=>{setWeight(e.target.value);tell("")}} aria-invalid={!valid}/></label>
      {edges.length>0 && <select aria-label="Chọn cạnh để sửa" value={edge?edges.indexOf(edge):-1}
        onChange={e=>{const item=edges[Number(e.target.value)];if(item)edit(item);else reset()}}>
        <option value={-1}>Chọn cạnh</option>
        {edges.map((item,k)=><option key={k} value={k}>{pair(item)} · {item.w}</option>)}
      </select>}
      {edge && <>
        <button type="button" disabled={!valid} onClick={()=>commit({...graph,edges:edges.map(e=>e===edge?{...e,w:Number(weight)}:e)},"Đã sửa trọng số.")}>Lưu {pair(edge)}</button>
        <button type="button" onClick={()=>commit({...graph,edges:edges.filter(e=>e!==edge)},"Đã gỡ cạnh.")}>Gỡ cạnh</button>
      </>}
      {first!==undefined && <button type="button" onClick={()=>remove(first)}>Xóa đỉnh {name(first)}</button>}
      {(edge || first!==undefined) && <button type="button" onClick={reset}>Bỏ chọn</button>}
    </div>
    <p role="status">{!valid?"Trọng số cần là số nguyên từ 1 đến 99.":notice || (first!==undefined?"Chọn đỉnh thứ hai để nối với "+name(first)+".":edge?"Đang sửa cạnh "+pair(edge)+".":"Trọng số áp dụng cho cạnh mới.")}</p>
  </section>;
}
