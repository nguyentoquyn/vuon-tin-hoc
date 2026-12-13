import { dragStyle, useDragPreview } from "./dragStyle";
import {useRef,useState,type ReactNode,type PointerEvent} from "react";
import "./number-edit.css";

export const numberIds:string[]=[
  "ucln-euclid-vong-lap","luy-thua-nhi-phan-python","sang-nguyen-to-bang-sang-eratosthenes",
  "phan-tich-thua-so-nguyen-to","tim-nghich-dao-modulo-bang-euclid-mo-rong","giai-he-dong-du-bang-so-du-trung-hoa",
  "icpc-floor-sum-bang-euclid","icpc-lucas-to-hop-modulo-nguyen-to","icpc-phi-euler-dem-nguyen-to-cung-nhau",
  "icpc-mobius-dem-cap-nguyen-to-cung-nhau","hsg11-tam-giac-pascal-va-truy-hoi-to-hop",
  "hsg11-gray-code-duyet-tap-con-thay-mot-bit","nim-va-xor-tong-trang-thai","icpc-nim-misere-truong-hop-cuoi",
  "icpc-burnside-to-mau-vong","icpc-sang-phan-doan-khoang-lon","hsg11-chu-ky-chu-so-cuoi-luy-thua",
  "icpc-combinadic-xep-hang-to-hop",
];
type Props={slug:string;input:string;apply:(value:string)=>void};
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
const mod=(x:number,n:number)=>(x%n+n)%n;
const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
const primes=[2,3,5,7,11,13,17,19,23,29,31];
const clamp=(n:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,n));
const labels=[
  ["a","b"],["Cơ số","Số mũ"],["Giới hạn"],["Tích"],["a","Modulo"],
  [],["n","m","a","b"],["n","k","p"],["n"],["A","B"],["Hàng n","Cột k"],
  ["Số bit"],[],[],["Số hạt","Số màu"],["Biên trái","Biên phải"],["Cơ số","Số mũ"],[],
];
const captions=[
  "Hai thanh độ dài · Xem phần dư trước khi chạy",
  "Tách số mũ thành các bit từ cao xuống thấp",
  "Mở rộng sàng · Các bội của 2 và 3 được đánh dấu trước",
  "Ghép thừa số · Chia hoặc nhân tích hiện tại",
  "Vòng số dư · Tô sáng vị trí của a",
  "Mỗi cặp là một đồng hồ số dư",
  "Chiều cao cột là phần nguyên của (a × i + b) / m",
  "Viết n và k theo cơ số nguyên tố p",
  "Các số sáng có ước chung lớn nhất với n bằng 1",
  "Ô sáng biểu thị cặp nguyên tố cùng nhau",
  "Đặt tọa độ trong tam giác Pascal",
  "Mỗi bước chỉ đổi một bit của mã Gray",
  "Nim thường · Người lấy viên cuối thắng",
  "Nim ngược · Người lấy viên cuối thua",
  "Thử tô một vòng hạt bằng bảng màu đã chọn",
  "Dịch đoạn sàng · Các bội của 2 và 3 được đánh dấu trước",
  "Quan sát chữ số cuối lặp lại khi tăng số mũ",
  "Dựng tập con · Kéo số vào tập hoặc bỏ một phần tử",
];
function digits(n:number,b:number){
  const a=[];
  do {a.unshift(n%b);n=Math.floor(n/b)}while(n);
  return a.join(" · ");
}
function Ring({size,active,colors}:{size:number;active?:number;colors?:number}){
  return <svg viewBox="0 0 120 120" className="nme-ring" aria-hidden="true">
    <circle cx="60" cy="60" r="43" stroke="var(--outline)" fill="none" strokeWidth="2"/>
    {seq(Math.min(60,size)).map(i=>{
      const angle=2*Math.PI*i/Math.min(size,60);
      return <circle key={i} cx={60+43*Math.sin(angle)} cy={60-43*Math.cos(angle)}
        r={Math.min(10,103/size)} fill={colors?"hsl("+((i%colors)*139%360)+" 74% 68%)":"var(--accent)"}/>
    })}
    {active!==undefined&&<path d="M60 60V17" stroke="#f19b3b" strokeWidth="5" strokeLinecap="round" transform={"rotate("+360*active/size+" 60 60)"}/>}
    <circle cx="60" cy="60" r="7" fill="var(--ink)"/>
  </svg>
}
function sketch(type:number,list:number[]):ReactNode{
  const [a,b,c,d]=list;
  switch(type){
    case 0:case 6:{
      const vals=type===0?[Math.abs(a),Math.abs(b),...(b?[Math.abs(a%b)]:[])]:seq(Math.min(10,a)).map(i=>Math.floor((i*c+d)/b));
      return vals.length?<div className="nme-bars">{vals.map((v,i)=><span key={i} style={{height:18+65*v/Math.max(1,...vals)+"%"}} title={String(v)}>
        {vals.length<=4||v<100?v:""}<small>{type===0?["|a|","|b|","dư"][i]:i}</small>
      </span>)}</div>:<b>0 cột</b>
    }
    case 1: return <b>{a} mũ {b} · Số mũ {b.toString(2)}₂</b>;
    case 2:case 8:case 15:{
      const first=type===15?a:1,n=type===15?b-a+1:a;
      return <>{n>60&&<small>60 số đầu</small>}<div className="nme-grid">{seq(Math.min(n,60)).map(i=>{
        const v=i+first;
        return <span key={v} data-dim={type===8?gcd(v,a)!==1:v===1||v>3&&(v%2===0||v%3===0)}>{v}</span>
      })}</div></>;
    }
    case 3:{
      let x=a;const factors=[];
      for(let i=2;i*i<=x;i++)while(x%i===0){x/=i;factors.push(i)}
      if(x>1)factors.push(x);
      return <b>{a} = {factors.join(" × ")}</b>
    }
    case 4:case 5:return <div className="nme-rings">{seq(list.length/2).map(i=>{
      const size=list[2*i+1],r=mod(list[2*i],size);
      return <div key={i}><Ring size={size} active={r}/><b>{r} mod {size}</b></div>
    })}</div>;
    case 7:return <b>n · {digits(a,c)}<br/>k · {digits(b,c)}</b>;
    case 9:return <>{(a>14||b>14)&&<small>Hiển thị tối đa 14 hàng và 14 cột</small>}<div className="nme-pairs" style={{gridTemplateColumns:"repeat("+Math.min(b,14)+",1fr)"}}>
      {seq(Math.min(a,14)*Math.min(b,14)).map(i=>{
        const x=1+Math.floor(i/Math.min(14,b)),y=1+i%Math.min(b,14);
        return <i key={i} title={x+", "+y} data-dim={gcd(x,y)>1}/>
      })}</div></>;
    case 10:return <div className="nme-triangle">{seq(a+1).map(i=><div key={i}>{seq(i+1).map(j=><i key={j} data-hot={i===a&&j===b}/>)}</div>)}</div>;
    case 11:return <b>{seq(Math.min(8,2**a)).map(i=>(i^(i>>1)).toString(2).padStart(a,"0")).join(" → ")}{a>3?" …":""}</b>;
    case 12:case 13:return <b>{list.join(" ⊕ ")} = {list.reduce((x,y)=>x^y)}</b>;
    case 14:return <Ring size={a} colors={b}/>;
    case 16:return <b>{seq(Math.min(9,b+1)).map(i=>(mod(a,10)**i)%10).join(" → ")}{b>8?" …":""}<br/><small>Từ số mũ 0</small></b>;
    case 17:return <b>{"{ "+list.join(", ")+" }"}</b>;
  }
}

function update(type:number,list:number[],piece:number,index:number){
  const next=list.slice();
  const [a,b]=list;
  if(type===17){
    if(piece===-1)return list.length>1?list.filter((_,i)=>index!==i):list;
    next[index]=piece;
    return [...new Set(next)].sort((x,y)=>x-y);
  }
  if(type===3){
    next[0]=piece>0?a*piece:a/(-piece);
    return Number.isInteger(next[0])&&next[0]>=2&&next[0]<=10000?next:list;
  }
  if(type===15&&index===2){
    const shift=clamp(piece,1-a,10000-b);
    return [a+shift,b+shift];
  }
  if(type===7&&index===2){
    next[2]=primes[clamp(primes.indexOf(list[2])+Math.sign(piece),0,primes.length-1)];
    return next;
  }
  const [min,max]=[
    [[-10000,10000]], [[-10000,10000],[0,32]], [[2,60]], [[2,10000]],
    [[-10000,10000],[2,10000]], [[-10000,10000],[2,100]],
    [[0,10000],[1,10000],[0,10000],[0,10000]],[[0,10000]],[[1,10000]],[[1,60]],
    [[b,12],[0,a]],[[1,6]],[[1,10000]],[[1,10000]],[[1,20],[1,10]],
    [[Math.max(1,b-49),b],[a,Math.min(10000,a+49)]],[[-10000,10000],[0,10000]],
  ][type][type===5?index%2:index]??[type===12||type===13?1:type===9?1:type===0?-10000:0,type===9?60:10000];
  next[index]=clamp(list[index]+piece,min,max);
  return next;
}

export default function NumberEdit({slug,input,apply}:Props){
  const t=numberIds.indexOf(slug);
  const list=input.trim().split(/[\s,;]+/).map(Number);
  const [picked,pick]=useState<number>();
  const [message,tell]=useState("");
  const [modelHeight,keepHeight]=useState<number>();
  const {preview,follow}=useDragPreview();
  const [drag,setDrag]=useState<{id:number;x:number;y:number;piece:number;over?:number}>();
  const root=useRef<HTMLDivElement>(null);
  const chips=t===17?[...seq(21).filter(i=>!list.includes(i)),-1]:
    t===3?[2,3,5,7,-2,-3,-5,-7]:t===11?[-1,1]:[10,14,12,13].includes(t)?[-2,-1,1,2]:[-10,-1,1,10];
  const text=(p:number)=>t===17?p===-1?"Bỏ":String(p):t===3?(p>0?"×":"÷")+Math.abs(p):p>0?"+"+p:String(p);
  const label=(i:number)=>t===5?(i%2?"m":"r")+(1+(i>>1)):t===12||t===13?"Đống "+(i+1):t===15&&i===2?"Dịch đoạn":t===17?i===list.length?"Thêm":"Ô "+(i+1):labels[t][i];
  const hit=(e:PointerEvent)=>{
    const slot=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-nme]");
    return slot&&root.current?.contains(slot)?Number(slot.dataset.nme):undefined;
  };
  function commit(p:number,i:number){
    const next=update(t,list,p,i);
    pick(undefined);
    if(next.join()===list.join()){
      tell(t===3?"Phép tính phải cho số nguyên từ 2 đến 10000.":t===17?"Cần giữ ít nhất một phần tử.":"Đã tới giới hạn. Thử một thẻ khác.");
      return;
    }
    tell("");apply(next.join(" "));
  }
  const view=drag?.over!==undefined?update(t,list,drag.piece,drag.over):list;
  return <div className="nme" ref={root}>
    <strong>{captions[t]}</strong>
    <div className="nme-model" style={{height:drag?modelHeight:undefined,overflow:"auto"}}>{sketch(t,view)}</div>
    <small>Kéo thẻ vào ô nét đứt hoặc chạm thẻ rồi chạm ô.{t===7?" Ô p chuyển sang số nguyên tố liền trước hoặc sau.":""}</small>
    <div className="nme-pieces">{chips.map(p=><button key={p} aria-pressed={p===picked}
      onPointerDown={e=>{
        if(e.button!==0||!e.isPrimary)return;
        keepHeight(root.current?.querySelector<HTMLElement>(".nme-model")?.offsetHeight);
        e.currentTarget.setPointerCapture(e.pointerId);
        setDrag({piece:p,id:e.pointerId,x:e.clientX,y:e.clientY});tell("");
      }}
      onPointerMove={e=>{
        if(drag?.id!==e.pointerId)return;
        const over=hit(e);
        follow(e);
        setDrag(old=>old&&old.over!==over?{...old,over}:old);
      }}
      onPointerUp={e=>{
        if(drag?.id!==e.pointerId)return;
        const i=hit(e);setDrag(undefined);
        if(i===undefined)pick(p);else commit(p,i);
      }}
      onLostPointerCapture={()=>setDrag(undefined)}
      onClick={e=>{if(!e.detail)pick(p)}}>{text(p)}</button>)}</div>
    <div className="nme-targets">{seq(list.length+Number(t===15||t===17)).map(i=><button key={i}
      data-nme={i} data-over={drag?.over===i} onClick={()=>picked===undefined?tell("Chọn một thẻ trước."):commit(picked,i)}>
      {(t===12||t===13)&&<span className="nme-stones" aria-hidden="true">{seq(Math.min(list[i],6)).map(j=><i key={j}/>)}</span>}
      <small>{label(i)}</small><b>{list[i]??"↔"}</b>
    </button>)}</div>
    <small role="status">{message||(picked!==undefined?"Đã chọn "+text(picked):"")}</small>
    {drag&&<span ref={preview} className="nme-ghost" style={dragStyle(drag)}>{text(drag.piece)}</span>}
  </div>
}
