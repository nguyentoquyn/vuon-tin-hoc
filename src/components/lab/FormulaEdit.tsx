import { dragStyle, useDragPreview } from "./dragStyle";
import {useRef,useState,type PointerEvent} from "react";
import {advancedBySlug} from "../../lib/advanced";
import "./formula-edit.css";

export const formulaIds:string[]=[
  "icpc-dem-mu-trong-giai-thua-legendre",
  "icpc-lagrange-tai-moc-lien-tiep",
  "icpc-grundy-tong-tro-choi",
  "icpc-karatsuba-ba-tich-con",
  "hsg11-dang-bezout-cua-uoc-chung",
  "icpc-diophantine-dem-nghiem-trong-hop",
  "hsg11-so-mu-cua-prime-trong-giai-thua",
  "hsg11-dem-so-khong-cuoi-giai-thua",
  "icpc-sang-tuyen-tinh-uoc-nho-nhat",
  "hsg11-so-uoc-tu-phan-tich-prime",
  "hsg11-tong-uoc-tu-phan-tich-prime",
  "icpc-pollard-rho-tim-uoc",
  "icpc-can-bac-hai-modulo-p",
  "icpc-catalan-dem-duong-khong-vuot",
  "hsg11-so-stirling-chia-tap-thanh-nhom",
  "hsg11-so-bell-dem-moi-phan-hoach",
  "hsg11-dem-anh-xa-toan-anh",
  "icpc-rank-hoan-vi-lehmer",
  "hsg11-dem-bang-bo-tru-so-chia-het",
];

type Props={slug:string;input:string;apply:(s:string)=>void};
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const titles=[
  "Tách n! thành các khối năm","Đổi độ cao các mốc","Thêm đá hoặc thử nước đi","Xưởng hệ số",
  "Cân hai vế Bézout","Dời khung nghiệm nguyên","Đếm bội trong n!","Ghép cặp 2 và 5",
  "Mở rộng sàng","Ghép thừa số để đếm ước","Ghép thừa số để cộng ước","Đường đua Rho",
  "So bình phương trên vòng dư","Đặt trần và đích","Chia các hạt vào nhóm","Vườn phân hoạch",
  "Nối nguồn với đích","Đổi chỗ trong hoán vị","Tô các bội trên dải số"
];
const labels=[
  ["n"],["p","x"],[],[],["a","b"],["a","b","c","x nhỏ","x lớn","y nhỏ","y lớn"],
  ["n","p"],["n"],["n"],["n"],["n"],["n"],["a","p"],["Số bước","Đích","Trần"],
  ["Số hạt","Số nhóm"],["Số hạt"],["Nguồn","Đích"],[],["n","Ước a","Ước b","Ước c"]
];
function factors(n:number) {
  const out:string[]=[];
  for(let i=2;i*i<=n;i++){
    let count=0;
    while(n%i===0){count++;n/=i}
    if(count)out.push(count===1?String(i):i+"^"+count);
  }
  if(n>1)out.push(String(n));
  return out.join(" × ")||"1";
}

function Preview({kind:k,values:v}:{kind:number;values:number[]}){
  const [a,b,c]=v;
  if(k===2||k===1||k===3){
    const bars=k===1?v.slice(2):k===3?v.slice(1):v;
    const scale=Math.max(1,...bars.map(Math.abs));
    return <div className="fe-bars">{bars.map((n,i)=><div key={i} data-alt={k===3?i>=a:n<0}>
      <span>{n}</span>
      <i style={{height:4+56*Math.abs(n)/scale}}/>
      <small>{k===2?"Đ"+(i+1):k===3?(i<a?"A":"B")+(i%a):"P"+i}</small>
    </div>)}</div>
  }
  if(k===5||k===13){
    const x0=k===5?v[3]:0,x1=k===5?v[4]:a,y0=k===5?v[5]:Math.min(-1,b-1),y1=k===5?v[6]:c;
    const x=(n:number)=>18+200*(n-x0)/Math.max(1,x1-x0);
    const y=(n:number)=>92-76*(n-y0)/Math.max(1,y1-y0);
    return <>
      <b>{k===5?a+"x + "+b+"y = "+c:"Đích "+b+" · không chạm độ cao "+c}</b>
      <svg viewBox="0 0 236 108" aria-hidden="true">
        <rect x="18" y="16" width="200" height="76" fill="none" stroke="var(--outline)"/>
        {k===5?<>{(x1-x0+1)*(y1-y0+1)<=200&&range(x1-x0+1).flatMap(i=>range(y1-y0+1).map(j=><circle key={i+"-"+j} cx={x(i+x0)} cy={y(j+y0)} r="1.8" fill="var(--muted)"/>))}
          <line x1={18} x2={x(x1)} y1={y((c-a*x0)/b)} y2={y((c-a*x1)/b)} stroke="var(--accent)" strokeWidth="2.5"/></>:
          <><path d="M18 16H218" stroke="#ff9f69" strokeWidth="3" strokeDasharray="6 4"/>
          <circle cx="18" cy={y(0)} r="6" fill="var(--accent)"/>
          <circle cx={x(a)} cy={y(b)} r="6" fill="#ffb464"/></>}
      </svg>
    </>
  }
  if(k===8||k===12||k===18){
    const total=k===12?b:a,shown=Math.min(24,total);
    return <><div className="fe-numbers">{range(shown).map(i=>{
      const n=i+(k===12?0:1);
      const count=k===12?Number(n*n%b===a%b):k===8?Number(n>2&&n%2===0):v.slice(1).filter(d=>n%d===0).length;
      return <span key={i} data-shade={Math.min(count,2)}>{n}</span>
    })}</div>
    <small>{k===8?"Màu sáng là bội của 2 lớn hơn 2.":k===12?"Tô x nếu x² ≡ "+a+" (mod "+b+").":"Xanh là bội của một ước, cam là phần giao."}{total>shown&&" Hiển thị 24 số đầu."}</small></>
  }
  if(k===14||k===15||k===16){
    return <><div className="fe-dots">{range(a).map(i=><i key={i}/>)}{!a&&"∅"}</div>
      {b!==undefined&&<div className="fe-dots">{range(b).map(i=><b key={i}/>)}{!b&&"∅"}</div>}
      <small>{k===15?"Thử thêm một hạt rồi xem từng cách chia theo số nhóm.":k===14?"Các nhóm phải khác rỗng, không phân biệt nhãn.":"Mỗi đích phải được nối với ít nhất một nguồn."}</small></>
  }
  if(k===17)return <b>Kéo một số đè lên số khác để hoán đổi. So sánh hạng sau mỗi lần đổi.</b>;
  if(k===4)return <b>{a} × x + ({b}) × y = ƯCLN({a}, {b})</b>;
  if(k===9||k===10)return <b>{a} = {factors(a)}</b>;
  if(k===11)return <b>x → (x² + c) mod {a}</b>;
  const p=k===6?b:5;
  return <><b>{a}! · {Math.floor(a/p)} khối đủ {p}, còn {a%p}</b>
    <div className="fe-numbers">{range(Math.min(a,24)).map(i=><span key={i} data-shade={(i+1)%(p*p)===0?2:Number((i+1)%p===0)}>{i+1}</span>)}</div>
    <small>Bội của {p} và {p}²{a>24?" trong 24 số đầu":""}</small></>
}

type Piece={name:string;value:number;type:"add"|"factor"|"prime"|"swap"|"remove"|"append"};
function pieces(k:number,v:number[]){
  const bank:Piece[]=[];
  const add=(n:number)=>bank.push({name:(n>0?"+":"")+n,value:n,type:"add"});
  if(k===17){
    if(v.length<12)bank.push({name:"Thêm "+(v.length+1),value:v.length+1,type:"append"});
    if(v.length>1)bank.push({name:"Bỏ "+v.length,value:v.length,type:"remove"});
  }else{
    [-1,1].forEach(add);
    if(k===2||k===13)[-2,2].forEach(add);
    if([0,6,7,8,11,18].includes(k))[-5,5].forEach(add);
    if([9,10,11].includes(k))for(const n of [2,3,5,7])bank.push({name:"×"+n,type:"factor",value:n});
    if([1,6,12].includes(k))for(const n of [3,5,7,13,17])bank.push({name:"p="+n,type:"prime",value:n});
  }
  return bank;
}

export default function FormulaEdit({slug,input,apply}:Props){
  const k=formulaIds.indexOf(slug);
  const v=input.trim().split(/[\s,;]+/).map(Number);
  const [picked,pick]=useState<Piece>();
  const [warning,warn]=useState("");
  const {preview,follow}=useDragPreview();
  const [ghost,move]=useState<{name:string;x:number;y:number;over?:number}>();
  const root=useRef<HTMLDivElement>(null);
  const start=useRef<{id:number;x:number;y:number;piece:Piece}|null>(null);
  const primeAt=k===1?0:(k===6||k===12)?1:-1;
  const drop=(piece:Piece,i:number)=>{
    const next=v.slice();
    pick(undefined);
    if(piece.type==="swap")[next[i],next[piece.value]]=[next[piece.value],next[i]];
    if(piece.type==="append")next.splice(i,0,piece.value);
    if(piece.type==="remove")next.splice(v.indexOf(piece.value),1);
    if(piece.type==="prime"){
      if(i!==primeAt){warn("Thả số nguyên tố vào ô p.");return}
      next[i]=piece.value;
    }
    if(piece.type==="add")next[i]+=piece.value;
    if(piece.type==="factor")next[i]*=piece.value;
    const raw=next.join(" ");
    try{advancedBySlug.get(slug)!.run(raw)}catch(e){warn((e as Error).message);return}
    warn("");apply(raw)
  };
  function target(e:PointerEvent<HTMLButtonElement>){
    const el=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-fe]");
    return el&&root.current?.contains(el)?Number(el.dataset.fe):undefined;
  }
  function actions(piece:Piece|undefined,i?:number){
    function tap(){
      if(i!==undefined&&picked)drop(picked,i);
      else if(piece){pick(piece);warn("")}
      else warn("Chọn một thẻ ở trên trước.")
    }
    return {
      onPointerDown(e:PointerEvent<HTMLButtonElement>){
        if(!piece||!e.isPrimary||e.button!==0)return;
        start.current={id:e.pointerId,x:e.clientX,y:e.clientY,piece};
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      onPointerMove(e:PointerEvent<HTMLButtonElement>){
        const s=start.current;
        if(!s||s.id!==e.pointerId||Math.hypot(e.clientX-s.x,e.clientY-s.y)<5)return;
        const over=target(e);
        follow(e);
        const x=e.clientX,y=e.clientY;
        move(old=>!old?{name:s.piece.name,x,y,over}:old.over!==over?{...old,over}:old);
      },
      onPointerUp(e:PointerEvent<HTMLButtonElement>){
        const s=start.current;
        if(!s||s.id!==e.pointerId)return;
        start.current=null;move(undefined);
        const to=target(e);
        if(Math.hypot(e.clientX-s.x,e.clientY-s.y)<5)tap();
        else if(to!==undefined)drop(s.piece,to);
      },
      onLostPointerCapture(){start.current=null;move(undefined)},
      onClick(e:React.MouseEvent){if(!piece||!e.detail)tap()},
    }
  }
  const name=(i:number)=>labels[k][i]??(k===1?"P("+(i-2)+")":k===2?"Đống "+(i+1):k===3?(i<=v[0]?"A":"B")+((i-1)%v[0]):"Ô "+(i+1));
  return <div className="fe-board" ref={root}>
    <strong>{titles[k]}</strong>
    <div className="fe-figure"><Preview kind={k} values={v}/></div>
    <small>Kéo thẻ vào ô bên dưới hoặc chạm thẻ rồi chạm ô.</small>
    <div className="fe-bank">{pieces(k,v).map(piece=><button key={piece.name} aria-pressed={piece.name===picked?.name} {...actions(piece)}>{piece.name}</button>)}</div>
    <div className="fe-slots">{v.map((n,i)=>k===3&&!i?null:<button key={i} data-fe={i} data-over={ghost?.over===i||picked?.type==="swap"&&picked.value===i}
      {...actions(k===17?{type:"swap",value:i,name:String(n)}:undefined,i)}><small>{name(i)}</small>{n}</button>)}</div>
    <small role="status">{warning||(picked?"Đã chọn "+picked.name:"")}</small>
    {ghost&&<span ref={preview} className="fe-ghost" style={dragStyle(ghost)}>{ghost.name}</span>}
  </div>
}
