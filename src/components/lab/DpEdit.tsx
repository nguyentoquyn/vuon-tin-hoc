import { dragStyle, useDragPreview } from "./dragStyle";
import {useEffect,useRef,useState,type KeyboardEvent} from "react";
import {advancedLabs} from "../../lib/advanced";
import "./dp-edit.css";

export const dpIds:string[]=advancedLabs.filter(l=>l.category==="dp").map(l=>l.slug);
type Props={slug:string;input:string;apply:(s:string)=>void};
const nums=(s:string)=>s.trim().split(/[\s,]+/).filter(Boolean);
const parts=(s:string)=>s.split(/[;\n]+/).map(x=>x.trim());
const replace=(a:string[],i:number,s:string,sep:string)=>a.map((v,j)=>j===i?s:v).join(sep);

function useCancel(cancel:()=>void){
  const latest=useRef(cancel);
  useEffect(()=>{latest.current=cancel});
  useEffect(()=>{
    const abort=()=>latest.current();
    window.addEventListener("blur",abort);
    window.addEventListener("resize",abort);
    return ()=>{
      window.removeEventListener("blur",abort);
      window.removeEventListener("resize",abort);
    };
  },[]);
}
function navigate(e:KeyboardEvent<HTMLButtonElement>,i:number,width:number){
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const step=({ArrowLeft:-1,ArrowRight:1,ArrowUp:-width,ArrowDown:width} as Record<string,number>)[e.key];
  if(!step)return;
  e.preventDefault();
  const sibling=e.currentTarget.parentElement?.children[i+step];
  if(sibling instanceof HTMLElement)sibling.focus();
}

function Gauge({title,value,max,min=0,send}:{title:string;value:number;max:number;min?:number;send:(n:string)=>void}){
  const [v,set]=useState(value);
  return <label className="dpe-scale"><b>{title} · {v}</b>
    <input type="range" min={min} max={max} value={v} aria-label={title}
      style={{backgroundSize:100*(v-min)/Math.max(1,max-min)+"% 8px,100% 8px"}}
      onChange={e=>set(+e.target.value)} onPointerUp={e=>send(e.currentTarget.value)}
      onPointerCancel={()=>set(value)} onKeyUp={e=>send(e.currentTarget.value)}
      onBlur={e=>{if(+e.currentTarget.value!==value)send(e.currentTarget.value)}}/>
  </label>
}

function Lane({title,items,send,columns}:{title:string;items:string[];send:(a:string[])=>void;columns?:number}){
  const [picked,pick]=useState<number>();
  const [over,aim]=useState<number>();
  const {preview,follow}=useDragPreview();
  const [ghost,move]=useState<{x:number;y:number;text:string}>();
  const source=useRef<{x:number;y:number;i:number;id:number}|undefined>(undefined);
  const root=useRef<HTMLDivElement>(null);
  const hit=(x:number,y:number)=>{
    const el=document.elementFromPoint(x,y)?.closest<HTMLElement>("[data-dpe]");
    return el&&root.current?.contains(el)?Number(el.dataset.dpe):undefined;
  };
  const reset=()=>{source.current=undefined;aim(undefined);move(undefined)};
  const cancel=()=>{reset();pick(undefined)};
  useCancel(cancel);
  const swap=(i:number,j:number)=>{
    const next=items.slice();
    [next[i],next[j]]=[next[j],next[i]];
    pick(undefined);
    if(i!==j)send(next);
  };
  function tap(i:number){if(picked===undefined)pick(i);else swap(picked,i)}
  const from=ghost?source.current?.i:picked;
  const swapping=from!==undefined&&over!==undefined&&over!==from;
  return <div className="dpe-lane" onKeyDown={e=>{
    if(e.key==="Escape"&&(source.current||picked!==undefined)){e.preventDefault();cancel()}
  }}>
    <b>{title}</b>{items.length>1&&<small role="status">{swapping?
      `Ô ${from+1} ↔ ô ${over+1} · ${items[from]} ↔ ${items[over]}`:
      from===undefined?"Kéo hoặc chọn hai ô để đổi chỗ.":`Ô ${from+1} · Chọn ô đích, Esc để hủy.`}</small>}
    <div ref={root} style={columns?{display:"grid",gridTemplateColumns:"repeat("+columns+",minmax(0,1fr))"}:undefined}>
      {items.map((v,i)=><button type="button" key={i} data-dpe={i} data-over={swapping&&over===i} aria-pressed={from===i}
        onKeyDown={e=>navigate(e,i,columns??1)}
        onFocus={()=>{if(picked!==undefined&&!source.current)aim(i)}} onBlur={()=>{if(!source.current)aim(undefined)}}
        aria-label={title+", ô "+(i+1)+", "+v}
        onPointerDown={e=>{
          if(!e.isPrimary||e.button!==0)return;
          e.currentTarget.focus({preventScroll:true});
          source.current={x:e.clientX,y:e.clientY,i,id:e.pointerId};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={e=>{
          const a=source.current;
          if(!a||a.id!==e.pointerId||Math.hypot(e.clientX-a.x,e.clientY-a.y)<5&&!ghost)return;
          aim(hit(e.clientX,e.clientY));
          if(ghost)follow(e);
          else move({x:e.clientX,y:e.clientY,text:v});
        }}
        onPointerUp={e=>{
          const a=source.current;
          if(!a||a.id!==e.pointerId)return;
          const j=hit(e.clientX,e.clientY);
          if(j!==undefined&&j!==a.i)swap(a.i,j);
          else if(!ghost&&j===i)tap(i);
          reset();
        }}
        onPointerCancel={cancel}
        onLostPointerCapture={reset}
        onClick={e=>{if(!e.detail){tap(i);aim(undefined)}}}>{swapping&&i===from?items[over]:swapping&&i===over?items[from]:v}</button>)}
    </div>
    {ghost&&<span aria-hidden="true" ref={preview} className="dpe-ghost" style={dragStyle(ghost)}>{ghost.text}</span>}
  </div>
}

function Paint({input,apply,slug}:Props){
  const path=slug==="quy-hoach-dong-duong-di-luoi";
  const rows=parts(input).map(r=>r.replace(/\s+/g,""));
  const width=rows[0].length;
  const initial=rows.join("");
  const [pattern,set]=useState(initial);
  const pen=useRef<{id:number;ink:string;cells:string[]}|undefined>(undefined);
  const cancel=()=>{if(pen.current){pen.current=undefined;set(initial)}};
  useCancel(cancel);
  const flip=(i:number)=>path?(initial[i]==="#"?".":"#"):(initial[i]==="1"?"0":"1");
  const commit=(a:string[])=>apply(rows.map((_,i)=>a.slice(i*width,(i+1)*width).join("")).join(";"));
  return <>
    <b>{path?"Vẽ tường hoặc mở đường":"Vẽ vùng ô 1"}</b>
    <small>Chạm để đảo ô · Kéo để tô</small>
    <div className="dpe-paint" style={{gridTemplateColumns:"repeat("+width+",minmax(0,1fr))",maxWidth:width*52}}>
    {[...pattern].map((v,i)=><button type="button" key={i} data-paint={i}
      data-preview={initial[i]!==v}
      onKeyDown={e=>{
        if(e.key==="Escape"&&pen.current){e.preventDefault();cancel()}
        else navigate(e,i,width);
      }}
      aria-label={"Hàng "+(Math.floor(i/width)+1)+", cột "+(i%width+1)+", "+(path?(v==="#"?"tường":"mở"):v)}
      aria-pressed={v==="#"||v==="1"}
      onPointerDown={e=>{
        if(!e.isPrimary||e.button!==0)return;
        e.currentTarget.focus({preventScroll:true});
        const ink=flip(i),cells=[...initial];cells[i]=ink;
        pen.current={id:e.pointerId,ink,cells};set(cells.join(""));
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={e=>{
        const a=pen.current;
        if(!a||a.id!==e.pointerId)return;
        const cell=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-paint]");
        if(!cell||!e.currentTarget.parentElement?.contains(cell))return;
        a.cells[Number(cell.dataset.paint)]=a.ink;set(a.cells.join(""));
      }}
      onPointerUp={e=>{
        if(pen.current?.id!==e.pointerId)return;
        const target=document.elementFromPoint(e.clientX,e.clientY);
        if(!target||!e.currentTarget.parentElement?.contains(target)){cancel();return}
        commit(pen.current.cells);pen.current=undefined;
      }}
      onPointerCancel={cancel}
      onLostPointerCapture={cancel}
      onClick={e=>{if(!e.detail){const a=[...initial];a[i]=flip(i);commit(a)}}}
    >{path&&v==="."?(i===0?"↘":i===pattern.length-1?"⚑":"·"):v}</button>)}
    </div>
  </>;
}

function Editor(props:Props){
  const {slug:s,input,apply}=props;
  const fields=parts(input);
  const [a,b]=input.split("|").map(v=>v.trim());
  const lane=(title:string,items:string[],send:(v:string[])=>void,columns?:number)=>
    <Lane title={title} items={items} send={send} columns={columns}/>;
  const gauge=(title:string,value:string,max:number,send=apply,min=0)=>
    <Gauge title={title} value={Number(value)} max={max} min={min} send={send}/>;
  const update=(i:number)=>(v:string)=>apply(replace(fields,i,v,"; "));
  if(/duong-di-luoi|hinh-chu-nhat|ma-tran-nhi-phan/.test(s))return <Paint {...props}/>;
  if(s.endsWith("fibonacci"))return gauge("Chỉ số n",a,30);
  if(s.endsWith("tong-khac-nhau"))return gauge("Tổng cần phân hoạch",a,24);
  if(/lat-bang-hai-hang|day-nen/.test(s))return gauge("Độ dài n",a,18);
  if(s.includes("profile-lat")){
    const [h,w]=nums(input);
    return <>{gauge("Chiều cao",h,4,x=>apply(x+" "+w),1)}{gauge("Chiều rộng",w,9,x=>apply(h+" "+x),1)}</>;
  }
  if(s.includes("bitmask-ghep-viec")){
    const k=fields.length;
    return lane("Đổi chi phí giữa hai ô",fields.flatMap(nums),list=>apply(fields.map((_,i)=>list.slice(i*k,i*k+k).join(",")).join(";")),k);
  }
  if(/balo/.test(s)){
    const basic=s.startsWith("balo"),w=basic?0:1,c=basic?2:0;
    return <>{gauge("Sức chứa",fields[c],basic?20:s.endsWith("gia-tri")?999:30,update(c))}
      {["Khối lượng","Giá trị","Số lượng"].slice(0,fields.length-1).map((title,j)=>
        <Lane key={j} title={title} items={nums(fields[w+j])} send={v=>update(w+j)(v.join(" "))}/>)}</>;
  }
  if(s.includes("doi-tien")||s.includes("tong-co-gioi")){
    if(b!==undefined)return <>{gauge("Số tiền",a,36,n=>apply(n+" | "+b))}
      {lane("Đổi số lượng giữa các mệnh giá",parts(b).map(v=>nums(v)[1]),list=>apply(a+" | "+parts(b).map((v,i)=>nums(v)[0]+" "+list[i]).join("; ")))}
      <small>Mệnh giá tương ứng · {parts(b).map(v=>nums(v)[0]).join(" · ")}</small></>;
    const coin=s.includes("doi-tien");
    return <>{gauge(coin?"Số tiền":"Tổng cần đạt",fields[1],coin?30:20,update(1))}
      {lane(coin?"Thứ tự mệnh giá":"Giới hạn từng biến",nums(fields[0]),list=>update(0)(list.join(" ")))}</>;
  }
  if(s.includes("lich-trong-so")||s.includes("phuong-an-toi-uu")){
    const rows=parts(b??input).map(nums);
    return <>{lane(b?"Đổi trọng số giữa các cạnh":"Đổi điểm thưởng giữa các ca",rows.map(v=>v[2]),list=>apply((b?a+" | ":"")+rows.map(([x,y],i)=>[x,y,list[i]].join(" ")).join("; ")))}
      <small>{rows.map(([x,y])=>x+" → "+y).join(" · ")}</small></>;
  }
  if(/lcs|chinh-sua/.test(s))return <>{fields.map((v,i)=><Lane key={i} title={i?"Chuỗi đích":"Chuỗi nguồn"} items={[...v]} send={list=>update(i)(list.join(""))}/>)}</>;
  if(b!==undefined){
    const right=(v:string)=>apply(a+" | "+v);
    if(s.includes("aho"))return <>{gauge("Độ dài",a,18,n=>apply(n+" | "+b))}
      {b.split(/\s+/).map((v,i)=><Lane key={i} title={"Mẫu cấm "+(i+1)} items={[...v]} send={list=>right(replace(b.split(/\s+/),i,list.join("")," "))}/>)}</>;
    if(s.includes("chuyen-trang-thai"))return <>{gauge("Phí đổi tuyến",a,99,n=>apply(n+" | "+b))}
      {lane("Đổi thứ tự các ngày · A / B",parts(b),v=>right(v.join("; ")))}</>;
    if(/phan-doan|chinh-xac/.test(s)){
      const list=nums(b),partition=s.includes("phan-doan");
      return <>{gauge(partition?"Số nhóm":"Số phần tử k",a,partition?Math.min(6,list.length):list.length,n=>apply(n+" | "+b),partition?1:0)}
        {lane("Xếp lại dãy",list,v=>right(v.join(" ")))}</>;
    }
    return <>{lane("Văn bản",[...a],list=>apply(list.join("")+" | "+b))}
      {s.includes("tu-dien")?<small>Từ điển · {b}</small>:lane("Mẫu",[...b],list=>right(list.join("")))}</>;
  }
  if(/doi-xung/.test(s))return lane("Đổi vị trí ký tự",[...input.trim()],v=>apply(v.join("")));
  const title=s.includes("gop-da")?"Đổi vị trí đá":s.includes("chuoi-ma-tran")?"Đổi kích thước ma trận":s.includes("sos")?"Đổi trọng số giữa các mask":s.includes("hai-dau")?"Đổi điểm hai đầu dãy":"Đổi vị trí trong dãy";
  return lane(title,nums(input),v=>apply(v.join(" ")));
}

export default function DpEdit(props:Props){
  return <div className="dpe" key={props.input}><Editor {...props}/></div>
}
