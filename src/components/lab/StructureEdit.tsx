import { dragStyle, useDragPreview } from "./dragStyle";
import {useState,type PointerEvent} from "react";
import {readList} from "../../lib/sorting-core";
import "./structure-edit.css";

export const structureIds=["ngan-xep-don-dieu","cua-so-truot-cuc-dai-bang-hang-doi","heap-hang-doi-uu-tien","icpc-persistent-stack-duong-cha","icpc-queue-gop-bang-hai-ngan","cay-fenwick-tong-tich-luy"];
type Props={slug:string;input:string;apply:(s:string)=>void};
type Drag={label:string;id:number;x:number;y:number;over?:string};
type Token={label:string;id:string};

function Heap({nodes}:{nodes:number[]}){
  const layers=Math.floor(Math.log2(nodes.length))+1;
  const width=Math.max(240,Math.min(8,2**(layers-1))*52);
  const centers=nodes.map((_,i)=>{
    const row=Math.floor(Math.log2(i+1)),count=2**row;
    return {x:width*(i+1-count+.5)/count,y:25+row*56};
  });
  return <div className="se-tree"><svg width={width} height={layers*56} role="img" aria-label={"Heap theo từng tầng "+nodes.join(", ")}>
    {centers.slice(1).map(({x,y},i)=><line key={i} x1={centers[i>>1].x} y1={centers[i>>1].y} x2={x} y2={y} stroke="var(--outline)" strokeWidth="3"/>)}
    {centers.map(({x,y},i)=><g key={i}><circle cx={x} cy={y} r={20} fill={i?"var(--paper)":"var(--action)"} stroke="var(--accent)" strokeWidth="2"/>
      <text x={x} y={y+5} fontSize="14" textAnchor="middle" fill={i?"var(--ink)":"var(--on-action)"}>{nodes[i]}</text></g>)}
  </svg></div>
}

export default function StructureEdit({slug,input,apply}:Props){
  const mode=structureIds.indexOf(slug);
  const [chosen,choose]=useState<Token>();
  const [ghost,drag]=useState<Drag>();
  const {preview:ghostRef,follow}=useDragPreview();
  const parts=input.split(";").map(s=>s.trim());
  const values=mode<3?readList(parts[0]):[];
  const k=mode===1?Number(parts[1]):1;
  let preview:number[]=[];
  const bank:Token[]=[],slots:Token[]=[];
  const add=(label:string,id=label)=>bank.push({label,id});
  const slot=(label:string,id=label)=>slots.push({label,id});
  let result="",note="",limit=false;
  let drop:(id:string,zone:string)=>void;
  const append=(op:string)=>apply([...parts,op].join("; "));
  if(mode<3){
    limit=values.length>=16;
    [-2,1,3,5,8,13].forEach(n=>add(String(n)));
    slot(["Đẩy vào stack","Thêm cuối dãy","Thêm vào heap"][mode],"add");
    const state:number[]=[];
    values.forEach((v,i)=>{
      if(mode===2){
        let j=state.push(v)-1;
        while(j>0){
          const p=(j-1)>>1;
          if(state[p]<=state[j])break;
          [state[p],state[j]]=[state[j],state[p]];
          j=p;
        }
      }else{
        if(mode===1&&state[0]<=i-k)state.shift();
        while(state.length&&(mode===1?values[state.at(-1)!]<=v:values[state.at(-1)!]<v))state.pop();
        state.push(i);
      }
    });
    preview=mode===2?state:state.map(i=>values[i]);
    result=preview.join("   ")||"∅";
    note=["Từ đáy đến đỉnh · Số mới đẩy ra các đỉnh nhỏ hơn.","Từ đầu đến cuối · Đầu deque là cực đại cửa sổ cuối.","Theo từng tầng · Nút mới nổi lên khi nhỏ hơn cha."][mode];
    drop=id=>apply([...values,Number(id)].join(", ")+(mode===1?"; "+k:""));
  }else if(mode===3){
    const stacks:number[][]=[[]];
    for(const op of parts){
      const [kind,v,n]=op.split(/\s+/);
      stacks.push(kind==="+"?[...stacks[+v],+n]:stacks[+v].slice(0,-1));
    }
    limit=parts.length>=16;
    [2,5,8].forEach(n=>add("+ "+n,String(n)));add("Lấy đỉnh","pop");
    stacks.forEach((s,i)=>slot("v"+i+" · "+(s.at(-1)??"∅"),String(i)));
    result=stacks.at(-1)!.join(" → ")||"∅";
    note="Đáy → đỉnh bản v"+parts.length+". Thả lệnh vào một phiên bản để tạo nhánh mới.";
    drop=(id,v)=>append(id==="pop"?"- "+v:"+ "+v+" "+id);
  }else if(mode===4){
    const front:string[]=[],back:string[]=[];
    for(const op of parts){
      if(op.startsWith("+"))back.push(op.slice(1).trim());
      if(op==="-"){
        if(!front.length)while(back.length)front.push(back.pop()!);
        front.pop();
      }
    }
    limit=parts.length>=16;
    ["tin","hoc","vui"].forEach(w=>add("+ "+w,"+ "+w));
    add("Lấy đầu","-");add("Đọc chuỗi","?");
    slot("Thực hiện lệnh");
    note="Ngăn lấy · "+(front.join(" / ")||"∅")+"　Ngăn nhận · "+(back.join(" / ")||"∅");
    result=[...front.reverse(),...back].join(" → ")||"∅";
    drop=id=>append(id);
  }else{
    const a=Array(Number(parts[0])).fill(0);
    for(const op of parts.slice(1)){
      const [kind,i,n]=op.split(/\s+/);
      if(kind==="add")a[Number(i)-1]+=Number(n);
    }
    limit=parts.length>=13;
    [-3,1,5].forEach(n=>add(n>0?"+"+n:String(n),String(n)));add("Tổng đến ô","sum");
    a.forEach((v,i)=>slot((i+1)+" · "+v,String(i+1)));
    note="Chỉ số · Giá trị. Thả số để cộng hoặc thả thẻ tổng để truy vấn.";
    result=a.reduce((s,v)=>s+v,0).toString();
    drop=(id,i)=>append(id==="sum"?"sum "+i:"add "+i+" "+id);
  }
  function target(e:PointerEvent<HTMLButtonElement>){
    const el=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-drop]");
    if(el&&e.currentTarget.closest(".se-work")?.contains(el))return el.dataset.drop;
  }
  function send(token:Token,zone:string){choose(undefined);drop(token.id,zone)}
  return <div className="se-work">
    <strong>{["Stack sau khi duyệt","Deque sau khi duyệt","Min-heap sau khi thêm","Phiên bản cuối","Đầu → cuối hàng","Tổng cả dãy"][mode]}</strong>
    <div className="se-result" role="status">
      {mode===2&&preview.length?<Heap nodes={preview}/>:preview.length?
        <div className="se-cards" data-stack={mode===0}>{preview.map((n,i)=><span key={i}>{n}</span>)}</div>:result}
    </div>
    <small>{note}</small>
    {mode<3&&<div className="se-in">Đầu vào · {values.join("  ")||"∅"}</div>}
    {mode===1&&<label>Độ rộng {k}<input type="range" min="1" max={values.length} value={k} onChange={e=>apply(parts[0]+"; "+e.target.value)}/></label>}
    <small>{limit?"Đã đủ lệnh. Hoàn tác hoặc đổi dữ liệu.":"Kéo thẻ vào khung nét đứt hoặc chạm thẻ rồi chạm đích."}</small>
    <div className="se-bank">{bank.map(t=><button key={t.id} disabled={limit} aria-pressed={chosen?.id===t.id}
      data-selected={chosen?.id===t.id}
      onPointerDown={e=>{
        if(!e.isPrimary||e.button!==0)return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag({label:t.label,id:e.pointerId,x:e.clientX,y:e.clientY});
      }}
      onPointerMove={e=>{
        if(ghost?.id!==e.pointerId)return;
        const over=target(e);
        follow(e);
        drag(old=>old&&old.over!==over?{...old,over}:old);
      }}
      onPointerUp={e=>{
        if(ghost?.id!==e.pointerId)return;
        const zone=target(e);drag(undefined);
        if(zone!==undefined)send(t,zone);else choose(t);
      }}
      onClick={e=>{if(e.detail===0)choose(t)}}
      onLostPointerCapture={()=>drag(undefined)}>{t.label}</button>)}</div>
    <div className="se-slots">{slots.map(s=><button key={s.id} data-drop={s.id} data-over={ghost?.over===s.id}
      onClick={()=>{if(chosen)send(chosen,s.id)}}>{s.label}</button>)}</div>
    {ghost&&<span ref={ghostRef} className="se-ghost" style={dragStyle(ghost)}>{ghost.label}</span>}
  </div>
}
