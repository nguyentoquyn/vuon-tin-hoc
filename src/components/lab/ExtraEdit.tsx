import { dragStyle, useDragPreview } from "./dragStyle";
import {useState,type PointerEvent} from "react";
import "./extra-edit.css";
export const extraIds=[
"icpc-giao-doan-thang-toa-do-nguyen","bao-loi-monotone-chain","icpc-dien-tich-day-giay","icpc-pick-dem-diem-nguyen","icpc-sap-goc-bang-tich-cheo","icpc-khoang-cach-doan-bang-chieu","icpc-diem-trong-da-giac-ban-tia","icpc-diem-trong-da-giac-loi-nhi-phan",
"cay-doan-truy-van-khoang","cau-truc-disjoint-set","dsu-hoan-tac-ghep-nhom-ve-moc","sparse-table-truy-van-tinh","icpc-sparse-table-phan-doan-roi","icpc-wavelet-tree-phan-tu-thu-k","icpc-trie-bit-xor-tham-lam","icpc-fenwick-tim-theo-tan-suat","icpc-xoa-canh-chay-nguoc-thoi-gian","ghep-cap-on-dinh-gale-shapley","bfs-duong-di-tren-luoi"];
type Props={slug:string;input:string;apply:(s:string)=>void};
const nums=(s:string)=>s.trim().split(/[\s,;]+/).map(Number);
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
function hull(points:number[][]){
 const sorted=[...points].sort(([x,y],[a,b])=>x-a||y-b);
 function chain(order:number[][]){
   const stack:number[][]=[];
   for(const p of order){
     while(stack.length>1){
       const a=stack.at(-2)!,b=stack.at(-1)!;
       if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break;
       stack.pop();
     }
     stack.push(p);
   }
   return stack.slice(0,-1);
 }
 return [...chain(sorted),...chain(sorted.reverse())];
}
function nearest([a,b,p]:number[][]){
 const dx=b[0]-a[0],dy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));
 return [a[0]+t*dx,a[1]+t*dy];
}
function Plane({slug,input,apply}:Props){
 const mode=extraIds.indexOf(slug),data=nums(input),points=range(data.length/2).map(i=>data.slice(i*2,i*2+2));
 const [picked,pick]=useState<number>();
 const [preview,set]=useState<number[]>();
 const low=[0,1].map(j=>Math.min(0,...points.map(p=>p[j]))-1);
 const size=Math.max(5,...points.flatMap(p=>p.map((x,j)=>x-low[j]+1)));
 const xy=(p:number[])=>[20+260*(p[0]-low[0])/size,280-260*(p[1]-low[1])/size];
 const shown=points.map((p,i)=>i===picked&&preview?preview:p);
 const screen=shown.map(xy);
 const project=(e:PointerEvent|React.MouseEvent)=>{
   const box=e.currentTarget.closest(".xe-plane")!.getBoundingClientRect();
   const snap=(v:number)=>Math.min(size,Math.max(0,Math.round((v-20)*size/260)));
   return [low[0]+snap((e.clientX-box.left)*300/box.width),low[1]+snap((box.bottom-e.clientY)*300/box.height)];
 };
 function put(i:number,p:number[]){
   set(undefined);pick(undefined);
   apply(points.map((a,j)=>j===i?p:a).flat().join(" "));
 }
 const line=(a:number[],b:number[],key:number)=><line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}/>;
 const origin=xy([0,0]);
 const name=(i:number)=>mode>=6&&!i?"P":mode===5&&i===2?"P":String.fromCharCode(65+i-(mode>=6?1:0));
 return <div className="xe">
  <strong>Kéo điểm trên mặt phẳng</strong>
  <div className="xe-plane" onClick={e=>{if(picked!==undefined)put(picked,project(e))}}>
   <svg viewBox="0 0 300 300" aria-hidden="true">
    <defs><pattern id="xe-dots" width={260/size} height={260/size} x="20" y="20" patternUnits="userSpaceOnUse"><circle cx="0" cy="0" r="2" fill="currentColor"/></pattern></defs>
    {size<=24&&<rect width="300" height="300" fill="url(#xe-dots)" opacity=".5"/>}
    <path stroke="currentColor" opacity=".35" d={"M0 "+origin[1]+"H300M"+origin[0]+" 0V300"}/>
    <g stroke="var(--accent)" strokeWidth="3" fill="var(--accent-soft)">
    {mode===0?<>{line(screen[0],screen[1],0)}<g stroke="#ec9954">{line(screen[2],screen[3],1)}</g></>:
      mode===4?screen.map((p,i)=>line(origin,p,i)):
      mode===5?<>{line(screen[0],screen[1],0)}<g stroke="#ef9944" strokeDasharray="4 5">{line(nearest(screen),screen[2],1)}</g></>:
      <polygon points={(mode===1?hull(screen):screen.slice(mode>=6?1:0)).map(p=>p.join(",")).join(" ")}/>}
    {mode===6&&<g stroke="#ed9945" strokeDasharray="4 5">{line(screen[0],[300,screen[0][1]],0)}</g>}
    </g>
   </svg>
   {screen.map(([x,y],i)=><button key={i} aria-label={name(i)+", tọa độ "+shown[i].join(", ")} aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown" aria-pressed={picked===i} style={{left:x/3+"%",top:y/3+"%"}}
     onPointerDown={e=>{if(e.isPrimary&&e.button===0){e.currentTarget.setPointerCapture(e.pointerId);pick(i)}}}
     onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))set(project(e))}}
     onPointerCancel={()=>{set(undefined);pick(undefined)}}
     onPointerUp={e=>{if(preview&&e.currentTarget.hasPointerCapture(e.pointerId))put(i,project(e))}}
     onClick={e=>{e.stopPropagation();if(!e.detail)pick(i)}}
     onKeyDown={e=>{
       const d:Record<string,number[]>={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]};
       if(d[e.key]){e.preventDefault();put(i,points[i].map((v,j)=>v+d[e.key][j]))}
     }}>{name(i)}</button>)}
  </div>
  <div className="xe-row">{shown.map((p,i)=><button key={i} aria-pressed={i===picked} onClick={()=>pick(i)}>{name(i)} ({p.join(", ")})</button>)}</div>
  <small>Chọn tên điểm rồi chạm vị trí mới. Dùng phím mũi tên để dịch từng đơn vị.</small>
 </div>
}

function Tiles({mode,input,apply}:{mode:number;input:string;apply:Props["apply"]}){
 const [selected,pick]=useState("");
 const {preview:floatRef,follow}=useDragPreview();
 const [hover,aim]=useState("");
 const [drag,set]=useState<{x:number;y:number;label:string}>();
 const [action,change]=useState("join");
 const [body,tail]=input.split("|");
 const parts=body.trim().split(mode>=16?/[;\n]+/:/;/).map(x=>x.trim()).filter(Boolean);
 const row=(keys:string[],labels:string[],lit:number[]=[])=><div className="xe-row">{keys.map((id,i)=>tile(id,labels[i],lit.includes(i)))}</div>;
 let commit:(from:string,to:string)=>void;
 function send(a:string,b:string){pick("");aim("");commit(a,b)}
 function tap(id:string){if(selected)send(selected,id);else if(mode===18&&[".","#"].includes(parts[Math.floor(+id/parts[0].length)][+id%parts[0].length]))send(id,id);else pick(id)}
 const hit=(e:PointerEvent)=>document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-xe]")?.dataset.xe;
 function tile(id:string,label:string,lit=false){
  return <button key={id} data-xe={id} data-over={hover===id} data-lit={lit} aria-pressed={selected===id||hover===id}
   onPointerDown={e=>{if(!e.isPrimary||e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId)}}
   onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId)){aim(hit(e)??"");if(drag)follow(e);else set({x:e.clientX,y:e.clientY,label})}}}
   onPointerUp={e=>{const dest=hit(e);if(dest===id)tap(id);else if(dest)send(id,dest);set(undefined);aim("")}}
   onLostPointerCapture={()=>{set(undefined);aim("")}} onClick={e=>{if(!e.detail)tap(id)}}>{label}</button>
 }
 const fields=nums(parts[0]);
 const n=fields[0];
 const ids=(a:number[])=>a.map((_,i)=>String(i));
 let content,title;
 if(mode===9||mode===10){
   title="Kéo giữa hai đỉnh để "+(action==="join"?"ghép nhóm":"hỏi xem chúng có cùng nhóm");
   commit=(a,b)=>apply(input+"; "+action+" "+a+" "+b);
   const groups=range(n),history:number[][]=[];
   for(const op of parts.slice(1)){
     const [name,u,v]=op.split(/\s+/);
     if(name==="mark")history.push(groups.slice());
     if(name==="undo"&&history.length)groups.splice(0,n,...history.pop()!);
     if(name==="join"){
       const x=groups[+u],y=groups[+v];
       groups.forEach((g,i)=>{if(g===y)groups[i]=x});
     }
   }
   content=<><div className="xe-row"><select aria-label="Thao tác" value={action} onChange={e=>change(e.target.value)}><option value="join">Ghép nhóm</option><option value="ask">Kiểm tra</option></select>
   {mode===10&&<><button onClick={()=>apply(input+"; mark")}>Lưu mốc</button><button disabled={!history.length} onClick={()=>apply(input+"; undo")}>Về mốc</button></>}</div>
   <div className="xe-row">{[...new Set(groups)].map(g=><div className="xe-group" key={g}>{groups.map((v,i)=>v===g?tile(String(i),String(i)):null)}</div>)}</div>
   <small>{parts.slice(1).join(" · ")}</small></>;
 }else if(mode===18){
   title="Kéo S hoặc T sang ô trống. Chạm ô để xây hoặc gỡ tường.";
   const w=parts[0].length,grid=[...parts.join("")];
   commit=(a,b)=>{
     if(grid[+a]==="S"||grid[+a]==="T"){if(grid[+b]!==".")return;[grid[+a],grid[+b]]=[grid[+b],grid[+a]]}
     else grid[+b]=grid[+a]==="#"?".":"#";
     apply(parts.map((_,i)=>grid.slice(i*w,i*w+w).join("")).join("\n"));
   };
   content=<div className="xe-grid" style={{gridTemplateColumns:"repeat("+w+",1fr)"}}>{grid.map((c,i)=>tile(String(i),c,c==="#"))}</div>;
 }else if(mode===17){
   title="Kéo hai người trong cùng hàng để đổi ưu tiên. Bên trái được chọn trước.";
   commit=(a,b)=>{
     const [r,i]=a.split(":").map(Number),[s,j]=b.split(":").map(Number);
     if(r!==s)return;
     const list=nums(parts[r]);[list[i],list[j]]=[list[j],list[i]];parts[r]=list.join(" ");apply(parts.join(";"));
   };
   content=parts.slice(1).map((v,i)=><div className="xe-group" key={i}><b>{i<n?"A":"B"}{i%n+1}</b>{nums(v).map((x,j)=>tile((i+1)+":"+j,(i<n?"B":"A")+x))}</div>);
 }else if(mode===16){
   title="Kéo cạnh vào lịch xóa. Kéo ra để giữ lại, kéo trong lịch để đổi thứ tự.";
   const order=nums(tail);
   const edge=(i:number)=>tile(String(i),i+" · "+nums(parts[i]).join("–"));
   commit=(a,b)=>{
     if(isNaN(+a))return;
     const from=order.indexOf(+a),to=order.indexOf(+b);
     if(from>=0)order.splice(from,1);
     if(b==="schedule"||to>=0)order.splice(to<0?order.length:to,0,+a);
     if(order.length)apply(body+"|"+order.join(" "));
   };
   content=<><div className="xe-group" data-xe="keep">Giữ {range(parts.length-1).map(i=>i+1).filter(i=>!order.includes(i)).map(edge)}</div><div className="xe-group" data-xe="schedule">Lịch xóa {order.map(edge)}</div></>;
 }else if(mode===14||mode===15){
   const xor=mode===14, a=xor?fields:nums(tail);
   title=xor?"Kéo số vào ô truy vấn XOR hoặc đổi chỗ hai số.":"Kéo để chuyển một lượt đếm sang ô khác.";
   commit=(u,v)=>{
     if(u==="q")return;
     if(xor&&v==="q"){apply(parts[0]+"; "+a[+u]);return}
     if(xor)[a[+u],a[+v]]=[a[+v],a[+u]];
     else if(a[+u]>0){a[+u]--;a[+v]++}
     apply(xor?a.join(" ")+"; "+parts[1]:body+"|"+a.join(" "));
   };
   content=<>{row(ids(a),a.map(String))}{xor?tile("q","⊕ "+parts[1],true):<strong>Thứ hạng k = {body}</strong>}</>;
 }else{
   const seg=mode===8;
   const [l,r,k]=seg?[0,-1]:nums(parts[1]);
   title="Kéo từ ô đầu đến ô cuối để "+(seg?"thêm truy vấn tổng.":"đặt lại khoảng truy vấn.");
   commit=(u,v)=>{
     const a=Math.min(+u,+v),b=Math.max(+u,+v);
     apply(seg?input+"; sum "+a+" "+(b+1):parts[0]+"; "+a+" "+b+(k?" "+Math.min(k,b-a+1):""));
   };
   content=<>{row(ids(fields),fields.map((v,i)=>i+" · "+v),range(fields.length).filter(i=>l<=i&&i<=r))}
    <small>Chỉ số · Giá trị</small><strong>{seg?parts.slice(1).join(" / "):"["+l+", "+r+"]"+(k?" · k = "+k:"")}</strong></>;
 }
 return <div className="xe"><strong>{title}</strong>{content}<small>Chạm lần lượt hai vị trí cũng được.</small>
 {drag&&<span ref={floatRef} className="xe-ghost" style={dragStyle(drag)}>{drag.label}</span>}</div>
}

export default function ExtraEdit(props:Props){
 const mode=extraIds.indexOf(props.slug);
 return mode<8?<Plane {...props}/>:<Tiles key={props.input} mode={mode} {...props}/>;
}
