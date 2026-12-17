import { useMemo, useEffect, useRef, useState, type PointerEvent } from "react";
import "./tree-edit.css";

const labels:Record<string,string[]> = {
  "danh-so-thoi-gian-trong-cay-de-tinh-cay-con":[],
  "tim-duong-kinh-cay-hai-luot-bfs":[],
  "icpc-cay-lca-rmq-euler":["u","v"],
  "icpc-cay-moi-nhan-tu-lca":["u","v","x"],
  "icpc-goc-dong-doi-cay-con":["Hỏi","Gốc mới"],
  "icpc-cay-tong-canh-qua-duong":["u","v"],
  "icpc-cay-dp-chon-dinh-khong-ke":["Điểm"],
  "icpc-cay-dp-ghep-canh":[],
  "xac-dinh-duong-dan-tren-cay-bang-heavy-light":["u","v"],
  "icpc-cay-ao-cho-nhom-dinh":["Giữ"],
  "icpc-tarjan-lca-ngoai-tuyen":["u","v"],
  "icpc-hop-map-cay-con":["Màu"],
  "icpc-mo-tren-cay-doi-trang-thai":["u","v"],
  "centroid-decomposition-truy-van-dinh-danh-dau-gan-nhat":["Hỏi","Đánh dấu"],
  "icpc-cay-tu-ma-prufer":["Mã"]
};
export const treeIds = Object.keys(labels);

function model(slug:string,input:string){
  const code=slug==="icpc-cay-tu-ma-prufer";
  const [body,suffix=""]=input.trim().split("|");
  const [size,...rows]=body.trim().split(/[;\n]+/).filter(s=>s.trim());
  const [n,...sequence]=size.trim().split(/\s+/).map(Number);
  const args=code?sequence:suffix.trim()?suffix.trim().split(/[\s,]+/).map(Number):[];
  const edges=rows.map(row=>row.trim().split(/[\s,]+/).map(Number));
  const nodes=Array.from({length:n},(_,i)=>i+1);
  const values=slug==="icpc-hop-map-cay-con"||slug==="icpc-cay-dp-chon-dinh-khong-ke";
  const parent:number[]=[];
  const layers:number[][]=code?[nodes]:[[1]];
  parent[1]=0;
  if(!code)for(const layer of layers){
    const children:number[]=[];
    for(const u of layer)for(const [a,b] of edges){
      const v=a===u?b:b===u?a:0;
      if(v&&parent[v]===undefined){parent[v]=u;children.push(v)}
    }
    if(children.length)layers.push(children);
  }
  const width=Math.max(208,...layers.map(row=>row.length*56));
  const height=layers.length*76;
  const xy:{x:number;y:number}[]=[];
  layers.forEach((row,j)=>row.forEach((v,i)=>xy[v]={x:(i+.5)*width/row.length,y:38+76*j}));
  function serialize(args:number[],edges:number[][]){
    return code?[n,...args].join(" "):[n,...edges.map(row=>row.join(" "))].join("\n")+(args.length?"|"+args.join(" "):"");
  }
  return {code,values,parent,edges,args,nodes,width,height,xy,serialize};
}

// Positive identifiers denote vertices, negative ones denote parameter slots.
export default function TreeEdit({slug,input,apply}:{slug:string;input:string;apply:(s:string)=>void}){
  const tree=useMemo(()=>model(slug,input),[slug,input]);
  const {code,values,parent,edges,args,nodes,width,height,xy,serialize}=tree;
  const [selected,select]=useState(0);
  const [message,tell]=useState("");
  const [drag,move]=useState<{from:number;over:number}>();
  const origin=useRef<{x:number;y:number;id:number;from:number;over?:number}|null>(null);
  const preview=useRef<HTMLSpanElement>(null);
  const field=useRef<HTMLDivElement>(null);
  const names=labels[slug];
  function name(i:number){
    if(values)return names[0]+" v"+(i+1);
    if(names[0]==="Hỏi"&&i>1)return names[1];
    return names[i%names.length]+(args.length>names.length&&names[0]!=="Hỏi"?" "+(Math.floor(i/names.length)+1):"");
  }
  function cancel(){
    origin.current=null;
    move(undefined);
    select(0);
    tell("");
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
  function commit(from:number,to:number){
    select(0);
    if(from===to)return;
    // Commit only a copy so rejected edits cannot mutate the cached layout.
    const args=tree.args.slice(),edges=tree.edges.map(row=>row.slice());
    if(from<0||to<0){
      if(from<0&&to<0) [args[-from-1],args[-to-1]]=[args[-to-1],args[-from-1]];
      else{
        const slot=-Math.min(from,to)-1,v=Math.max(from,to);
        if(values)[args[slot],args[v-1]]=[args[v-1],args[slot]];
        else args[slot]=v;
      }
    }else{
      if(code){tell("Hãy thả nhãn lên một ô mã phía dưới.");return}
      if(from===1){tell("Đỉnh 1 là gốc. Hãy kéo một nhánh bên dưới.");return}
      if(parent[from]===to){tell("Nhánh này đã nối với đỉnh "+to+".");return}
      for(let v=to;v;v=parent[v])if(v===from){
        tell("Đỉnh "+to+" thuộc nhánh đang kéo. Nối như vậy sẽ tạo chu trình.");return;
      }
      const edge=edges.find(([a,b])=>a===from&&b===parent[from]||b===from&&a===parent[from])!;
      edge[edge[0]===from?1:0]=to;
    }
    tell("");
    apply(serialize(args,edges));
  }
  function tap(i:number){
    tell("");
    if(selected) commit(selected,i);
    else select(i);
  }
  function target(x:number,y:number){
    const element=document.elementFromPoint(x,y)?.closest<HTMLElement>("[data-vtree]");
    return element&&field.current?.contains(element)?Number(element.dataset.vtree):0;
  }
  function handlers(i:number){
    return {
      "data-vtree":i,
      "aria-pressed":selected===i||drag?.from===i,
      "data-over":drag?.over===i,
      onPointerDown(e:PointerEvent<HTMLButtonElement>){
        if(!e.isPrimary||e.button!==0||origin.current)return;
        origin.current={from:i,x:e.clientX,y:e.clientY,id:e.pointerId};
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove(e:PointerEvent<HTMLButtonElement>){
        const o=origin.current;
        if(!o||o.id!==e.pointerId)return;
        const x=e.clientX,y=e.clientY;
        if(o.over===undefined&&Math.hypot(x-o.x,y-o.y)<5)return;
        const over=target(x,y);
        if(preview.current)preview.current.style.transform=`translate3d(${x}px,${y}px,0) translate(-50%,-90%)`;
        if(o.over!==over){
          o.over=over;
          move({from:o.from,over});
        }
      },
      onPointerUp(e:PointerEvent<HTMLButtonElement>){
        const o=origin.current;
        if(!o||o.id!==e.pointerId)return;
        origin.current=null;
        move(undefined);
        if(o.over===undefined&&Math.hypot(e.clientX-o.x,e.clientY-o.y)<5){tap(i);return}
        const over=target(e.clientX,e.clientY);
        if(over)commit(o.from,over);
        else tell("Thả vào một đỉnh hoặc ô tham số.");
      },
      onLostPointerCapture(e:PointerEvent<HTMLButtonElement>){if(origin.current?.id===e.pointerId)cancel()},
      onPointerCancel:cancel,
      onKeyDown(e:React.KeyboardEvent<HTMLButtonElement>){
        if(e.key==="Enter"&&e.repeat)e.preventDefault();
        const delta=["ArrowRight","ArrowDown"].includes(e.key)?1:["ArrowLeft","ArrowUp"].includes(e.key)?-1:0;
        if(!delta||!field.current)return;
        e.preventDefault();
        e.stopPropagation();
        const buttons=Array.from(field.current.querySelectorAll<HTMLButtonElement>("[data-vtree]"));
        buttons[(buttons.indexOf(e.currentTarget)+delta+buttons.length)%buttons.length]?.focus();
      },
      onClick(e:React.MouseEvent){if(e.detail===0)tap(i)}
    };
  }
  const branch=drag&&drag.from>0&&drag.over>0&&drag.from!==drag.over&&!code?drag:null;
  let invalid=!!branch&&(branch.from===1||parent[branch.from]===branch.over);
  if(branch)for(let v=branch.over;v;v=parent[v])if(v===branch.from)invalid=true;
  return <div className="vtree-edit" ref={field}>
    <strong>{code?"Ghép mã Prüfer":"Ghép nhánh cây"}</strong>
    <p>{code?(args.length?"Kéo nhãn đỉnh vào ô mã.":"Chỉ hai đỉnh nên mã rỗng, không có nhãn cần điền."):
      "Kéo đỉnh con lên cha mới để chuyển cả nhánh."}
      {!code&&args.length>0&&(values?" Kéo thẻ "+names[0].toLowerCase()+" lên đỉnh khác để hoán đổi.":" Kéo thẻ bên dưới lên đỉnh cần chọn.")}
      {(!code||args.length>0)&&" Hoặc chạm lần lượt hai vị trí."}</p>
    <div className="vtree-scroll">
      <div className="vtree-plot" style={{width,height}}>
        <svg width={width} height={height} aria-hidden="true">
          {edges.map(([a,b,w],i)=><g key={i}>
            <line x1={xy[a].x} y1={xy[a].y} x2={xy[b].x} y2={xy[b].y}/>
            {w!==undefined&&<text x={(xy[a].x+xy[b].x)/2} y={(xy[a].y+xy[b].y)/2}>{w}</text>}
          </g>)}
          {branch&&<line x1={xy[branch.from].x} y1={xy[branch.from].y} x2={xy[branch.over].x} y2={xy[branch.over].y}
            strokeDasharray="6 4" style={{stroke:invalid?"var(--vt-sheet)":"var(--accent)",strokeWidth:4}}/>}
        </svg>
        {nodes.map(i=><button key={i} type="button" {...handlers(i)} aria-label={"Đỉnh "+i}
          data-mark={!values&&args.includes(i)} style={{left:xy[i].x,top:xy[i].y}}>{i}
          {values&&<small>{args[i-1]}</small>}</button>)}
      </div>
    </div>
    {args.length>0&&<div className="vtree-chips">{args.map((v,i)=><button key={i} type="button" {...handlers(-i-1)}>
      {name(i)} <b>{v}</b></button>)}</div>}
    <small role="status">{branch?(invalid?"Không thể ghép nhánh này.":"Chuyển nhánh "+branch.from+" sang đỉnh "+branch.over):selected?"Đã chọn "+(selected>0?"đỉnh "+selected:name(-selected-1))+". Chạm đích hoặc chạm lại để bỏ chọn.":message}</small>
    <span ref={preview} hidden={!drag} aria-hidden="true" className="vtree-float">{drag&&(drag.from>0?drag.from:name(-drag.from-1))}</span>
  </div>
}
