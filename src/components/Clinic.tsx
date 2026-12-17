import { useState,useEffect,useRef } from "react";
import { cases, wards } from "../lib/clinicCases";
import { runClinic } from "../lib/clinicRunner";
import ClinicBip from "./ClinicBip";
import "./clinic.css";

const key="vt-clinic-v1";
const draftKey="vt-python-clinic";
const advice:Record<string,string>={
  SyntaxError:"Kiểm tra dấu hai chấm, ngoặc và dấu nháy ở dòng này và dòng ngay trước.",
  IndentationError:"So sánh độ thụt dòng với các lệnh cùng khối.",
  NameError:"Kiểm tra tên biến và nơi gán giá trị trước khi dùng.",
  EOFError:"Đếm số lần đọc input() và so với số dòng đầu vào.",
  IndexError:"Đối chiếu chỉ số với độ dài dãy. Chỉ số đầu tiên là 0.",
  ValueError:"Kiểm tra dữ liệu trước khi chuyển kiểu hoặc tách thành nhiều biến.",
  ZeroDivisionError:"Thử tìm trường hợp mẫu số bằng 0.",
  TypeError:"Kiểm tra kiểu dữ liệu của các giá trị trong biểu thức.",
};
type Results=Awaited<ReturnType<typeof runClinic>>;
function Changes({before,after}:{before:string;after:string}){
  const a=before.split("\n"), b=after.split("\n");
  if(b.length>300)return <pre>{after}</pre>;
  const lengths=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--){
    lengths[i][j]=a[i]===b[j]?1+lengths[i+1][j+1]:Math.max(lengths[i+1][j],lengths[i][j+1]);
  }
  const rows=[];
  let i=0,j=0;
  while(i<a.length||j<b.length){
    if(i<a.length&&a[i]===b[j]){
      rows.push(<span key={i+"="+j}>{"  "+a[i++]+"\n"}</span>);j++;
    }else if(i<a.length&&(j===b.length||lengths[i+1][j]>=lengths[i][j+1])){
      rows.push(<del key={"-"+i}>{"− "+a[i++]+"\n"}</del>);
    }else rows.push(<ins key={"+"+j}>{"+ "+b[j++]+"\n"}</ins>);
  }
  return <pre className="cl-diff">{rows}</pre>;
}

const fold=(s:string)=>s.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d");
const catalog=wards.flatMap(w=>w.items.map(x=>({
  item:x, text:fold([w.name,x.title,x.topic,x.task].join(" "))
})));

export default function Clinic(){
  const [query,search]=useState("");
  const [index,setIndex]=useState(0), [done,save]=useState<string[]>([]);
  const [edit,write]=useState(cases[0].code), [level,hint]=useState(0);
  const [results,report]=useState<Results>([]),[busy,wait]=useState(false);
  const [error,warn]=useState(""),[revealed,reveal]=useState(false);
  const [stored,persist]=useState(true);
  const runner=useRef<AbortController|null>(null),field=useRef<HTMLTextAreaElement>(null);
  const drafts=useRef(new Map<string,string>());
  const c=cases[index], lines=edit.split("\n"), sample=c.tests[0];
  const ward=wards.find(w=>w.items.some(x=>x.id===c.id))!;
  const success=results.length===c.tests.length&&results.every(r=>r.ok);
  const missed=results.findIndex(r=>!r.ok);
  const problem=results[missed]?.error;
  const match=problem?.match(/^Dòng (\d+) · (\w+)/);
  const line=Number(match?.[1]);
  function goToLine(){
    const el=field.current!;
    const offset=lines.slice(0,line-1).reduce((n,t)=>n+t.length+1,0);
    el.focus();
    el.setSelectionRange(offset,offset+lines[line-1].length);
    el.scrollTop=Math.max(0,(line-3)*parseFloat(getComputedStyle(el).lineHeight));
  }
  function keep(text:string){
    if(text===c.code)drafts.current.delete(c.id);
    else drafts.current.set(c.id,text);
    try{
      if(!drafts.current.size)sessionStorage.removeItem(draftKey);
      else sessionStorage.setItem(draftKey,JSON.stringify([c.id,[...drafts.current]]));
    }catch{persist(false)}
  }
  useEffect(()=>{
    try{
      const [id,entries]=JSON.parse(sessionStorage.getItem(draftKey)||"[null,[]]");
      for(const [item,text] of entries){
        if(typeof text==="string"&&text.length<=12000&&cases.some(x=>x.id===item))drafts.current.set(item,text);
      }
      const i=cases.findIndex(x=>x.id===id);
      if(i>=0){setIndex(i);write(drafts.current.get(id)??cases[i].code)}
    }catch{persist(false)}
    try{
      const ids=JSON.parse(localStorage.getItem(key)||"[]");
      if(Array.isArray(ids))save(cases.filter(x=>ids.includes(x.id)).map(x=>x.id));
    }catch{persist(false)}
    return ()=>runner.current?.abort();
  },[]);
  function reset(i:number){
    if(i===index)keep(c.code);
    search("");setIndex(i);write(drafts.current.get(cases[i].id)??cases[i].code);hint(0);report([]);warn("");reveal(false);
  }
  function update(text:string){keep(text);write(text);report([]);warn("")}
  function insert(text:string){
    const el=field.current!;
    const start=el.selectionStart;
    update(edit.slice(0,start)+text+edit.slice(el.selectionEnd));
    requestAnimationFrame(()=>{el.focus();el.setSelectionRange(start+text.length,start+text.length)});
  }
  async function check(){
    if(!edit.trim()||busy)return;
    const controller=new AbortController();runner.current=controller;
    wait(true);warn("");report([]);

    try{
      const r=await runClinic(edit,c.tests,controller.signal);
      if(controller.signal.aborted)return;
      report(r);
      if(r.length===c.tests.length&&r.every(x=>x.ok)){
        const next=Array.from(new Set([...done,c.id]));
        save(next);
        try{localStorage.setItem(key,JSON.stringify(next))}catch{persist(false)}
      }
    }catch(e){if(!controller.signal.aborted)warn(e instanceof Error?e.message:"Chưa chạy được Python.")}
    finally{runner.current=null;wait(false)}
  }
  const terms=fold(query.trim()).split(/\s+/);
  const matches=query.trim()?catalog.filter(row=>terms.every(t=>row.text.includes(t))):[];
  const pending=ward.items.find(x=>!done.includes(x.id));
  const next=pending?cases.indexOf(pending):-1;
  const other=cases.findIndex(x=>!done.includes(x.id));
  return <div className="clinic">
    <header><ClinicBip mood={busy?"busy":success?"success":error||results.length?"error":"idle"}/>
      <div><a href="/luyen-python/">← Luyện Python</a><h1>Phòng khám lỗi lập trình</h1>
      <span>Đã chữa {done.length}/{cases.length} ca</span> <progress value={done.length} max={cases.length}/></div>
    </header>
    <input type="search" aria-label="Tìm ca trong mọi chuyên đề" placeholder={"Tìm trong "+cases.length+" ca · ví dụ bitmask, đồ thị…"} value={query} disabled={busy} onChange={e=>search(e.target.value)}/>
    {query.trim()&&<div className="cl-search">
      <small role="status">{matches.length?matches.length+" ca phù hợp":"Chưa tìm thấy ca phù hợp. Thử từ khóa khác."}</small>
      {matches.map(({item})=><button key={item.id} disabled={busy} onClick={()=>{
        if(item!==c)reset(cases.indexOf(item));else search("");
      }}>{done.includes(item.id)?"✓ ":""}{item.topic} · {item.title}</button>)}
    </div>}
    <div className="cl-wards">{wards.map(w=><button key={w.name} disabled={busy} aria-pressed={ward===w}
      onClick={()=>{if(w!==ward)reset(cases.indexOf(w.items.find(x=>!done.includes(x.id))??w.items[0]))}}>
      {w.name} <small>{w.items.filter(x=>done.includes(x.id)).length}/{w.items.length}</small></button>)}</div>
    <select aria-label="Chọn ca bệnh" disabled={busy} value={index} onChange={e=>reset(+e.target.value)}>
      {cases.map((x,i)=>ward.items.includes(x)&&<option key={x.id} value={i}>{done.includes(x.id)?"✓ ":""}Ca {i+1} · {x.topic} · {x.title}</option>)}
    </select>
    <article>
      <small>01　KHÁM TRIỆU CHỨNG</small><h2>{c.title}</h2><p>{c.task}</p>
      <div className="cl-vitals">{["Đầu vào","Mã gốc trả về","Cần đạt"].map((t,i)=><div key={t}>{t}<pre>{[sample.input,c.symptom,sample.expected][i]||"∅"}</pre></div>)}</div>
    </article>
    <div className="cl-grid">
      <article><small>02　TÌM VÀ SỬA LỖI</small><h3>{ward===wards[0]?"Tìm dòng nghi vấn":"Tìm các lỗi liên quan"}</h3>
        <form onSubmit={e=>{e.preventDefault();check()}}>
          <div className="cl-editor">
            <pre aria-hidden="true">{lines.map((_,i)=>i+1).join("\n")}</pre>
            <textarea key={c.id} ref={field} aria-label="Sửa chương trình Python" wrap="off" spellCheck={false}
              autoCapitalize="off" autoComplete="off" disabled={busy} value={edit} maxLength={12000}
              rows={Math.max(7,Math.min(20,lines.length+1))}
              onScroll={e=>{e.currentTarget.previousElementSibling!.scrollTop=e.currentTarget.scrollTop}}
              onKeyDown={e=>{
                if(e.key==="Enter"&&!e.nativeEvent.isComposing){
                  e.preventDefault();
                  const before=edit.slice(0,e.currentTarget.selectionStart).split("\n").pop()!;
                  insert("\n"+(before.match(/^[ \t]*/)?.[0]??"")+(before.trimEnd().endsWith(":")?"    ":""));
                }
              }}
              onChange={e=>update(e.target.value)}/>
          </div>
          <div className="cl-actions">
          <button type="button" disabled={busy} onClick={()=>insert("    ")}>Thụt 4 dấu cách</button>
          <span>{lines.length} dòng · {c.tests.length} bộ thử</span></div>
          {edit!==c.code&&<details><summary>Đối chiếu mã gốc</summary><Changes before={c.code} after={edit}/></details>}
          <div className="cl-actions">{busy?<button type="button" onClick={()=>{runner.current?.abort();warn("Đã dừng. Bạn có thể sửa mã rồi chạy lại.")}}>Dừng chạy</button>:<button className="cl-run" disabled={!edit.trim()}>▶ Kiểm tra bản sửa</button>}
          <button disabled={busy} type="button" onClick={()=>reset(index)}>Làm lại</button></div>
        </form>
      </article>
      <article><small>03　PHIẾU KIỂM TRA</small>
        <div role="status"><h3>{busy?"Bíp đang chạy Python…":success?"Đã chữa khỏi!":results.length?"Đạt "+results.filter(x=>x.ok).length+"/"+c.tests.length+" bộ thử":"Bíp trực ca"}</h3>
        {error|| (busy?"Lần đầu có thể mất chút thời gian.":success?c.why:match?advice[match[2]]||"Kiểm tra giá trị các biến ở dòng báo lỗi.":problem|| (missed>=0?"Xem bộ thử "+(missed+1)+" và so sánh hai kết quả.": "Thử dự đoán nguyên nhân trước khi mở gợi ý nhé."))}</div>
        {line>=1&&line<=lines.length&&<button type="button" onClick={goToLine}>↗ Sửa dòng {line}</button>}
        {results.map((r,i)=><details key={i} open={i===missed}><summary>{r.ok?"✓ Đạt":"✕ Chưa đạt"} · Bộ thử {i+1}</summary>
          Đầu vào<pre>{c.tests[i].input||"∅"}</pre>Cần đạt<pre>{c.tests[i].expected}</pre>Thực tế<pre>{r.error||r.actual||"∅"}</pre></details>)}
        {!success&&<>{c.hints.slice(0,level).map((h,i)=><p key={i}>💡 {h}</p>)}
        {level<c.hints.length?<button disabled={busy} onClick={()=>hint(level+1)}>Gợi ý {level+1}/{c.hints.length}</button>:!revealed&&<button onClick={()=>reveal(true)}>Xem cách sửa</button>}</>}
        {(revealed||success)&&<div className="cl-note">Cách sửa mẫu<pre>{c.solution}</pre><details><summary>Xem dòng đã sửa so với mã gốc</summary><Changes before={c.code} after={c.solution}/></details>{!success&&c.why}</div>}
        {success&&<button className="cl-run" onClick={()=>reset(next>=0?next:other>=0?other:(index+1)%cases.length)}>{other<0?"Ôn lại các ca":"Ca tiếp theo"} →</button>}
      </article>
    </div>
    <p>{stored?"Lưu tiến độ trên thiết bị và bản nháp trong thẻ trình duyệt này.":"Không lưu được đầy đủ tiến độ hoặc bản nháp."} Để chạy khi mất mạng, hãy tải <a href="/ngoai-tuyen/">gói Python</a> trước.</p>
  </div>
}
