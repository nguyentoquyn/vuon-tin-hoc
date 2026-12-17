import { useId, useMemo, useEffect, useRef, useState } from "react";
import "./graph-edit.css";

// Only opt in to labs whose first block is n [start] followed by u v [w].
const plain = ["bfs","dfs","thanh-phan-lien-thong","do-thi-hai-phan","cau-do-thi",
  "diem-khop-do-thi","duong-di-euler","duong-di-hamilton-voi-bitmask","to-mau-do-thi-quay-lui"];
const arrows = ["sap-xep-topo","kosaraju","hien-thuc-bipartite-matching","phat-hien-chu-trinh-trong-do-thi",
  "icpc-do-thi-dag-phu-duong-di","icpc-phu-dinh-hai-phia-konig","icpc-dominator-dag-tu-lca","icpc-ghong-thua-do-thi-co-chu-trinh"];
const weighted = ["kruskal","icpc-nguong-duong-di-minimax-mst","icpc-cay-khung-thay-the-canh","icpc-cay-khung-kiem-dinh-canh-bat-buoc"];
const flow=["luong-cuc-dai-edmonds-karp","icpc-luong-dinic"];
const costs = ["dijkstra","0-1-bfs","bellman-ford","floyd-warshall","hsg11-dp-tren-do-thi-phu-thuoc",
  "khoi-phuc-duong-di-dijkstra","duong-di-ngan-nhat-tren-dag","icpc-do-thi-duong-di-bat-buoc-qua-canh",
  "icpc-duong-di-voi-tai-nguyen",...flow];
export const graphIds:string[]=[...plain,...arrows,...weighted,...costs];

type Props={slug:string;input:string;apply:(value:string)=>void};
type Drag={from:number;over:number};

export default function GraphEdit({slug,input,apply}:Props){
  const arrow=useId().replace(/[^a-z0-9]/gi,"");
  const board=useRef<HTMLDivElement>(null);
  const preview=useRef<SVGLineElement>(null);
  const hovered=useRef(0);
  const pointer=useRef<number|null>(null);
  const [first,pick]=useState(0);
  const [drag,show]=useState<Drag>();
  const [weight,setWeight]=useState("1");
  const [warning,warn]=useState("");
  const [body,tail]=input.split("|");
  const {header,edges}=useMemo(()=>{
    const [header,...edges]=body.trim().split(/[;\n]+/).filter(s=>s.trim()).map(row=>row.trim().split(/[\s,]+/).map(Number));
    return {header,edges};
  },[body]);
  const n=header[0],directed=arrows.includes(slug)||costs.includes(slug);
  const valued=weighted.includes(slug)||costs.includes(slug);
  const divide=slug==="hien-thuc-bipartite-matching"||slug==="icpc-phu-dinh-hai-phia-konig"?Number(tail):0;
  const binary=slug==="0-1-bfs";
  const signed=["bellman-ford","floyd-warshall","kruskal","hsg11-dp-tren-do-thi-phu-thuoc","duong-di-ngan-nhat-tren-dag","icpc-cay-khung-thay-the-canh","icpc-cay-khung-kiem-dinh-canh-bat-buoc"].includes(slug);
  const min=signed?-99:slug==="icpc-do-thi-duong-di-bat-buoc-qua-canh"?1:0,max=binary?1:99;
  const points=useMemo(()=>Array.from({length:n},(_,i)=>{
    if(divide){
      const left=i<divide;
      const size=left?divide:n-divide;
      return {x:left?63:237,y:size===1?150:30+240*(left?i:i-divide)/(size-1)};
    }
    const angle=i*2*Math.PI/n-Math.PI/2;
    return {x:150+(n===1?0:120)*Math.cos(angle),y:150+(n===1?0:120)*Math.sin(angle)};
  }),[n,divide]);
  function cancel(){
    pointer.current=null;
    show(undefined);
    pick(0);
    warn("");
  }
  useEffect(()=>{
    cancel();
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape")cancel()};
    window.addEventListener("keydown",escape);
    window.addEventListener("resize",cancel);
    window.addEventListener("blur",cancel);
    return ()=>{
      window.removeEventListener("keydown",escape);
      window.removeEventListener("resize",cancel);
      window.removeEventListener("blur",cancel);
    };
  },[input]);
  function commit(rows:number[][]){
    apply([header,...rows].map(row=>row.join(" ")).join("\n")+(tail===undefined?"":"|"+tail));
    pick(0);
    warn("");
  }
  function connect(from:number,to:number){
    if(from===to){pick(0);return}
    if(divide){
      if((from<=divide)===(to<=divide)){warn("Chọn một đỉnh ở mỗi phía.");return}
      if(from>divide)[from,to]=[to,from];
    }
    const index=edges.findIndex(([a,b])=>(a===from&&b===to)||(!directed&&a===to&&b===from));
    if(index>=0&&!valued){commit(edges.filter((_,i)=>i!==index));return}
    if(valued&&(!/^-?\d+$/.test(weight)||+weight<min||+weight>max)){
      warn("Nhập số nguyên từ "+min+" đến "+max+" trước khi nối.");return;
    }
    if(index>=0&&edges[index][2]!==+weight){
      commit(edges.map((edge,i)=>i===index?[edge[0],edge[1],+weight]:edge));
    }else if(index>=0)commit(edges.filter((_,i)=>i!==index));
    else commit([...edges,valued?[from,to,+weight]:[from,to]]);
  }
  function choose(i:number){
    warn("");
    if(first)connect(first,i);
    else pick(i);
  }
  function hit(x:number,y:number){
    const box=board.current!.getBoundingClientRect();
    const cursor={x:(x-box.left)*300/box.width,y:(y-box.top)*300/box.height};
    const over=points.findIndex(p=>(p.x-cursor.x)**2+(p.y-cursor.y)**2<625)+1;
    return {over,cursor};
  }
  // The live endpoint follows the pointer independently of the static graph.
  function track(from:number,x:number,y:number,start=false){
    const {over,cursor}=hit(x,y);
    if(!start&&over&&hovered.current===over)return;
    const end=points[over-1]??cursor;
    preview.current?.setAttribute("x2",String(end.x));
    preview.current?.setAttribute("y2",String(end.y));
    if(start||hovered.current!==over){
      hovered.current=over;
      show({from,over});
    }
  }
  const source=drag?.from||first;
  const dest=drag?.over||0;
  const previous=edges.find(([a,b])=>(a===source&&b===dest)||(!directed&&a===dest&&b===source));
  const removing=previous&&(!valued||previous[2]===Number(weight));
  const action=removing?"Gỡ":previous?"Sửa":"Nối";
  const paths=useMemo(()=>edges.map(([from,to,w],i)=>{
    const a=points[from-1],b=points[to-1];
    const angle=Math.atan2(b.y-a.y,b.x-a.x);
    const x=Math.cos(angle),y=Math.sin(angle);
    const bend=directed&&edges.some(([v,u])=>v===to&&u===from)?12:0;
    const mx=(a.x+b.x)/2-bend*y,my=(a.y+b.y)/2+bend*x;
    const d=from===to?"M"+a.x+" "+a.y+" c-50 35 50 35 0 0":
      "M"+a.x+" "+a.y+" Q"+(mx-bend*y)+" "+(my+bend*x)+" "+(b.x-x*23)+" "+(b.y-y*23);
    return <g key={i} opacity={!source||from===source||(!directed&&to===source)?1:.36}>
      <path d={d} stroke="var(--accent)" strokeWidth="2.3" fill="none" markerEnd={directed?"url(#"+arrow+")":undefined}/>
      {valued&&<text x={mx} y={my+(from===to?31:5)} textAnchor="middle">{w}</text>}
    </g>;
  }),[edges,points,directed,source,arrow,valued]);
  return <section className="ge-lab" aria-label="Vẽ cạnh đồ thị">
    <div className="ge-map" ref={board} style={{maxWidth:n>8?420:350}}>
      <svg viewBox="0 0 300 300" aria-hidden="true">
        <defs><marker id={arrow} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path fill="var(--accent)" d="M0 0L6 3 0 6Z"/></marker></defs>
        {paths}
        <line ref={preview} visibility={drag?"visible":"hidden"} x1={points[source-1]?.x} y1={points[source-1]?.y} stroke={removing?"var(--vt-sheet)":"var(--accent)"} strokeDasharray="4 4" strokeWidth="4"/>
      </svg>
      {points.map(({x,y},i)=><button key={i} type="button" style={{left:x/3+"%",top:y/3+"%"}} aria-label={"Đỉnh "+(i+1)}
        aria-pressed={source===i+1} data-over={drag?.over===i+1}
        onPointerDown={e=>{
          if(!e.isPrimary||e.button!==0||pointer.current!==null)return;
          pointer.current=e.pointerId;
          e.currentTarget.setPointerCapture(e.pointerId);
          warn("");
          track(i+1,e.clientX,e.clientY,true);
        }}
        onPointerMove={e=>{
          if(pointer.current===e.pointerId&&e.currentTarget.hasPointerCapture(e.pointerId))track(i+1,e.clientX,e.clientY);
        }}
        onPointerUp={e=>{
          if(pointer.current!==e.pointerId||!e.currentTarget.hasPointerCapture(e.pointerId))return;
          pointer.current=null;
          const {over}=hit(e.clientX,e.clientY);
          show(undefined);
          if(over===i+1)choose(i+1);
          else if(over)connect(i+1,over);
        }}
        onLostPointerCapture={e=>{if(pointer.current===e.pointerId)cancel()}}
        onPointerCancel={cancel}
        onKeyDown={e=>{
          if(e.key==="Enter"&&e.repeat)e.preventDefault();
          const delta=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;
          if(!delta)return;
          e.preventDefault();
          e.stopPropagation();
          board.current?.querySelectorAll("button")[(i+n+delta)%n]?.focus();
        }}
        onClick={e=>{if(!e.detail)choose(i+1)}}>{i+1}</button>)}
    </div>
    <div className="ge-guide">
      <b>{n} đỉnh · {edges.length} cạnh {directed?"có hướng":"vô hướng"}</b>
      <p>Kéo hoặc chạm hai đỉnh để nối. {valued?"Nối lại cùng trọng số để gỡ, khác để sửa.":"Nối lại để gỡ."}</p>
      {valued&&<label>{flow.includes(slug)?"Sức chứa":"Trọng số"}
        <input type="number" min={min} max={max} value={weight} onChange={e=>setWeight(e.target.value)}/></label>}
      <span role="status">{warning||(dest&&dest!==source?action+" "+source+(directed?" → ":" — ")+dest:source?"Từ "+source+" · Chọn đích hoặc Esc":"")}</span>
      <details><summary>Danh sách cạnh</summary>
        <div>{edges.map(([u,v,w],i)=><button type="button" key={i} onClick={()=>commit(edges.filter((_,j)=>i!==j))}>
          {u}{directed?" → ":" — "}{v}{valued?" ("+w+")":""} ×
        </button>)}</div>
      </details>
    </div>
  </section>
}
