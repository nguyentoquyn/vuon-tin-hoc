import { dragStyle, useDragPreview } from "./dragStyle";
import { useMemo, useState } from "react";
import "./sequence-edit.css";

const stringTitles:Record<string,string>={
  "kmp-tim-chuoi":"Thử mẫu KMP",
  "icpc-tim-chu-ky-tu-bien-chuoi":"Dệt chu kỳ",
  "icpc-kmp-dem-xuat-hien-tien-to":"Đếm tiền tố",
  "icpc-z-array-doi-chieu-tien-to":"Đối chiếu tiền tố",
  "icpc-manacher-ban-kinh-doi-xung":"Ghép gương đối xứng",
  "icpc-booth-xoay-tu-dien":"Xoay vòng chữ",
  "suffix-array-tim-mau-chuoi":"Tìm mẫu trong hậu tố",
  "icpc-lcp-kasai-dem-chuoi-con":"Ghép các đuôi chung",
};
export const sequenceIds=[
  "day-con-tong-lon-nhat-kadane","tong-doan-bang-mang-tien-to","tim-cap-co-tong-hai-con-tro","cua-so-truot",
  "hsg11-tham-lam-han-chot-som","hsg11-tham-lam-thoi-gian-xu-ly-ngan-truoc","hsg11-tham-lam-chia-viec-hai-may",
  "hsg11-tham-lam-balo-phan-so","tham-lam-doi-tien","cay-tien-to-trie","hsg11-duyet-tap-con-con-cua-mask",
  "meet-in-the-middle-dem-tap-con-co-tong-muc-tieu","hsg11-truyen-rang-buoc-trong-tim-kiem","hsg11-xay-dung-hoan-vi-k-nghich-the",
  ...Object.keys(stringTitles)
];

type Props={slug:string; input:string; apply:(s:string)=>void};
type Cell={value:string;caption?:string;lit?:boolean;size?:number};
type Row={title:string;items:Cell[];set:(id:string,pos:number)=>string};
type Plan={title:string;action:string;tokens:string[];rows:Row[];preview:string};
const numbers=(s:string)=>s.trim().split(/[ ,\s]+/).map(Number);
const cells=(list:(string|number)[])=>list.map(value=>({value:String(value)}));
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
const change=<T,>(a:T[],i:number,v:T)=>a.map((x,j)=>j===i?v:x);
const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(n,b));
const sum=(a:number[])=>a.reduce((v,t)=>v+t,0);
const signed=["−1","+1","−5","+5"];
const inc=(s:string)=>Number(s.replace("−","-"));

function model(slug:string,input:string):Plan {
  const fields=input.trim().split(slug.includes("tham-lam")||slug.includes("truyen-rang")?/[;\n]+/:/;/).map(x=>x.trim());
  const [a,b]=fields;
  const edit=(i:number,value:string)=>change(fields,i,value).join("; ");
  if(stringTitles[slug]){
    const letters=[...a];
    const booth=slug.includes("booth");
    const row=(s:string,i:number):Row=>({
      title:i?"Mẫu cần tìm":"Dải chữ",
      items:[...s].map((value,j)=>({value,caption:String(j),lit:slug.includes("manacher")?value===[...s].reverse()[j]:value===letters[0]})),
      set:(v,j)=>edit(i,v==="↻"?letters.slice(j).concat(letters.slice(0,j)).join(""):change([...s],j,v).join(""))
    });
    const tokens=[...new Set(["a","b","c","x",...letters.filter(v=>v.trim())])].slice(0,9);
    const common=letters.map((_,i)=>{
      let j=0;
      while(i+j<letters.length&&letters[j]===letters[i+j])j++;
      return j;
    });
    const border=common.findIndex((n,i)=>i>0&&i+n===letters.length);
    const suffixes=letters.map((_,i)=>letters.slice(i).join("")).sort();
    return {title:stringTitles[slug],action:booth?"Thả ↻ vào chữ sẽ đứng đầu, hoặc thay một chữ.":"Thả chữ lên một ô để thay ký tự.",
      tokens:booth?["↻",...tokens]:tokens,rows:b?[row(a,0),row(b,1)]:[row(a,0)],
      preview:b?"Vị trí khớp · "+(range(letters.length).filter(i=>letters.slice(i).join("").startsWith(b)).join(", ")||"chưa có"):
        slug.includes("manacher")?"Ảnh gương · "+letters.slice().reverse().join(""):
        slug.includes("ky-tu")||slug.includes("chu-ky")?"Khối lặp ngắn nhất · "+range(letters.length).map(i=>letters.slice(0,i+1).join("")).find(u=>u.repeat(Math.floor(letters.length/[...u].length))===a):
        slug.includes("kasai")?"Hai hậu tố đầu khi sắp xếp · "+suffixes.slice(0,2).join(" / "):
        slug.includes("z-array")?"Độ dài khớp tiền tố từ ô 1 trở đi · "+(common.slice(1).join(" ")||"không có ô tiếp"):
        booth?"Xoay trái một bước · "+letters.slice(1).concat(letters[0]).join(""):
        "Tiền tố riêng dài nhất cũng là hậu tố · "+(border<0?"∅":letters.slice(border).join(""))};
  }
  if(slug==="cay-tien-to-trie"){
    const words=a.split(/\s+/);
    return {title:"Tách nhánh Trie",action:"Kéo một từ vào ô độ dài để lấy phần đầu làm truy vấn.",tokens:[...new Set(words)],
      rows:[{title:"Số chữ cái giữ lại",items:cells(range(Math.max(...words.map(w=>w.length))).map(i=>i+1)),set:(v,j)=>edit(1,v.slice(0,j+1))}],
      preview:"Tiền tố "+b+" · "+(words.filter(w=>w.startsWith(b)).join(", ")||"không khớp từ nào")};
  }
  if(slug.includes("truyen-rang")){
    return {title:"Miền giá trị",action:"Thả một số vào biến để thêm hoặc bỏ số đó. Mỗi biến cần ít nhất một giá trị.",tokens:["1","2","3","4","5"],
      rows:[{title:"Các biến",items:fields.map((s,i)=>({value:numbers(s).join(" · "),caption:"X"+(i+1),lit:numbers(s).length===1})),
        set:(v,i)=>{const set=new Set(numbers(fields[i]));if(set.has(+v)){if(set.size>1)set.delete(+v)}else set.add(+v);return edit(i,[...set].sort().join(" "))}}],
      preview:"Mỗi giá trị chỉ được dùng cho một biến."};
  }
  if(slug.includes("cua-mask")){
    const count=[...a].filter(x=>x==="1").length;
    return {title:"Bật bit cho tập con",action:"Thả 0 hoặc 1 để tắt hoặc bật một bit.",tokens:["0","1"],
      rows:[{title:"Giá trị từng bit",items:[...a].map((value,i)=>({value,lit:value==="1",caption:String(2**(a.length-i-1))})),set:(v,i)=>change([...a],i,v).join("")}],
      preview:count+" bit bật · "+2**count+" tập con kể cả tập rỗng"};
  }
  if(slug.includes("nghich-the")){
    const [n,k]=numbers(a);
    return {title:"Thiết kế nghịch thế",action:"Thả mức tăng giảm vào n hoặc k. Khi giảm n, k được giữ trong giới hạn mới.",tokens:signed,
      rows:[{title:"Độ dài và số cặp ngược",items:[{value:String(n),caption:"n"},{value:String(k),caption:"k"}],set:(v,i)=>{
        const m=i?n:clamp(n+inc(v),1,15);return m+" "+clamp(i?k+inc(v):k,0,m*(m-1)/2)}}],
      preview:"Giới hạn k · 0 đến "+n*(n-1)/2};
  }
  if(slug.includes("tham-lam")){
    const bag=slug.includes("balo"),coin=slug.includes("doi-tien"),deadline=slug.includes("han-chot"),machines=slug.includes("hai-may");
    const rows:Row[]=[];
    if(bag||coin)rows.push({title:bag?"Sức chứa":"Số tiền",items:cells([a]),set:v=>edit(0,String(clamp(+a+inc(v),0,coin?50:1000)))});
    const data=coin?numbers(b).map(x=>[x]):fields.slice(bag?1:0).map(numbers);
    const max=Math.max(...data.map(d=>d[0]));
    for(const col of (bag||deadline?[0,1]:[0])){
      rows.push({title:col?(bag?"Giá trị từng món":"Hạn chót từng việc"):coin?"Mệnh giá":bag?"Khối lượng từng món":"Thời lượng từng việc",
        items:data.map((d,i)=>({value:String(d[col]),caption:(coin?"Xu ":bag?"Món ":"Việc ")+(i+1),size:col?undefined:d[0]/max})),
        set:(v,i)=>{
          const next=clamp(data[i][col]+inc(v),col?(deadline?-1000:0):1,1000);
          return coin?edit(1,change(numbers(b),i,next).join(" ")):edit(i+Number(bag),change(data[i],col,next).join(" "));
        }});
    }
    const load=[0,0];
    for(const [v] of data)load[load[0]<=load[1]?0:1]+=v;
    return {title:bag?"Cân hành lý":coin?"Đổi tiền":machines?"Chia tải hai máy":"Xếp lịch",action:"Kéo mức thay đổi vào thẻ cần chỉnh.",tokens:signed,rows,
      preview:bag?"Tổng khối lượng · "+sum(data.map(d=>d[0])):coin?"Ưu tiên đồng lớn nhất · "+max:machines?"Tải máy A / B · "+load.join(" / "):"Tổng thời lượng · "+sum(data.map(d=>d[0]))};
  }
  const half=slug.includes("meet-in"),prefix=slug.startsWith("tong-doan"),pair=slug.startsWith("tim-cap"),windowed=slug==="cua-so-truot";
  const [goal,list]=input.split("|");
  const values=numbers(half?list:a);
  const [l,r]=prefix?numbers(b):[0,windowed?+b-1:values.length-1];
  const rows:Row[]=[];
  const tokens=prefix?["Trái","Phải"]:windowed?["Rộng đến"]:pair?[]:signed.slice();
  if(half||pair){
    if(pair)tokens.push(...signed);
    rows.push({title:"Tổng mục tiêu",items:cells([half?goal.trim():b]),set:v=>half?clamp(+goal+inc(v),-1000,1000)+" | "+list.trim():edit(1,String(clamp(+b+inc(v),-198,198)))});
  }
  const split=Math.floor(values.length/2);
  rows.push({title:half?"Hai nửa A và B":"Dãy theo chỉ số",items:values.map((v,i)=>({value:String(v),caption:(half?i<split?"A · ":"B · ":"")+i,lit:half?i<split:prefix||windowed?i>=l&&i<=r:v>0,size:Math.abs(v)/Math.max(1,...values.map(Math.abs))})),
    set:(v,i)=>{
      if(prefix)return edit(1,v==="Trái"?i+" "+Math.max(i,r):Math.min(i,l)+" "+i);
      if(windowed)return edit(1,String(i+1));
      const next=change(values,i,clamp(values[i]+inc(v),half?-100:-99,half?100:99));
      if(pair)next.sort((a,b)=>a-b);
      return half?goal.trim()+" | "+next.join(" "):edit(0,next.join(", "));
    }});
  return {title:prefix?"Đặt hai biên":windowed?"Mở cửa sổ":pair?"Hai con trỏ":half?"Chia đôi dãy":"Đồi và thung lũng",tokens,rows,
    action:prefix?"Kéo thẻ biên vào ô đầu và ô cuối đoạn.":windowed?"Kéo thẻ đến ô cuối cửa sổ đầu tiên.":pair?"Kéo mức thay đổi vào ô hoặc đích. Dãy tự xếp tăng.":"Kéo mức tăng giảm vào thẻ số.",
    preview:prefix||windowed?"Tổng vùng sáng · "+sum(values.slice(l,r+1)):half?"Số tập con hai phía · "+2**split+" và "+2**(values.length-split):pair?"Hai đầu · "+values[0]+" + "+values.at(-1):"Tổng cả dãy · "+sum(values)};
}

export default function SequenceEdit({slug,input,apply}:Props){
  const plan=useMemo(()=>model(slug,input),[slug,input]);
  const {preview,follow}=useDragPreview();
  const [picked,pick]=useState("");
  const [drag,move]=useState<{id:number;x:number;y:number;hit?:string;v:string}>();
  const drop=(v:string,key:string)=>{
    const [r,i]=key.split("-").map(Number);
    const next=plan.rows[r].set(v,i);
    pick("");move(undefined);
    if(next!==input)apply(next);
  };
  return <div className="sqe">
    <strong>{plan.title}</strong>
    <p>{plan.action} Hoặc chạm thẻ rồi chạm đích.</p>
    <div className="sqe-bank">{plan.tokens.map(v=><button key={v} aria-pressed={picked===v}
      onPointerDown={e=>{
        if(!e.isPrimary||e.button!==0)return;
        e.currentTarget.setPointerCapture(e.pointerId);
        move({id:e.pointerId,x:e.clientX,y:e.clientY,v});
      }}
      onPointerMove={e=>{
        if(e.pointerId!==drag?.id)return;
        const hit=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-sqe]")?.dataset.sqe;
        follow(e);
        move(old=>old&&old.hit!==hit?{...old,hit}:old);
      }}
      onPointerUp={e=>{
        if(e.pointerId!==drag?.id)return;
        const el=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-sqe]");
        if(el?.dataset.sqe&&e.currentTarget.closest(".sqe")?.contains(el))drop(v,el.dataset.sqe);
        else {pick(v===picked?"":v);move(undefined)}
      }}
      onLostPointerCapture={()=>move(undefined)}
      onClick={e=>{if(!e.detail)pick(v===picked?"":v)}}>{v}</button>)}</div>
    {plan.rows.map(({title,items},r)=><div key={r}>
      <b>{title}</b>
      <div className="sqe-row">{items.map(({value,lit,size,caption},i)=>{
        const key=r+"-"+i;
        return <button key={key} data-sqe={key} data-lit={lit} data-over={drag?.hit===key} onClick={()=>picked&&drop(picked,key)}>
          {caption&&<small>{caption}</small>}
          {size!==undefined&&<i style={{height:4+36*size}}/>}
          {value}
        </button>
      })}</div>
    </div>)}
    <span role="status">{plan.preview}</span>
    {drag&&<span ref={preview} className="sqe-ghost" style={dragStyle(drag)}>{drag.v}</span>}
  </div>
}
