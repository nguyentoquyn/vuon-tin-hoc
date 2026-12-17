import {useState,useEffect,useRef} from "react";
import {readings} from "../lib/readCode";
import {LessonPythonTrace} from "./LessonPythonTrace";

const key="vt-reading-code-v1";
const draftKey="vt-python-reading";
const fold=(s:string)=>s.toLowerCase().normalize("NFD").replace(/\p{M}/gu,"").replaceAll("đ","d");
const topics=Array.from(new Set(readings.map(r=>r.topic)));
const catalog=readings.map((r,i)=>({...r,i,text:fold([r.title,r.topic,r.level].join(" "))}));
const sections=topics.map(name=>({name,items:catalog.filter(r=>r.topic===name)}));
export default function ReadCode(){
  const drafts=useRef(new Map<string,string>());
  const overview=useRef<HTMLDetailsElement>(null);
  const heading=useRef<HTMLDivElement>(null);
  const [query,search]=useState("");
  const [level,filterLevel]=useState("");
  const [topic,filterTopic]=useState("");
  const [todo,filterTodo]=useState(false);
  const [index,choose]=useState(0);
  const [done,save]=useState<string[]>([]);
  const [temporary,warn]=useState(false);
  const current=readings[index];
  const [restored,ready]=useState(false);
  function keep(code:string){
    if(code===current.code)drafts.current.delete(current.id);
    else drafts.current.set(current.id,code);
    try{
      if(drafts.current.size)sessionStorage.setItem(draftKey,JSON.stringify([...drafts.current]));
      else sessionStorage.removeItem(draftKey);
    }catch{warn(true)}
  }
  useEffect(()=>{
    try{
      for(const [id,text] of JSON.parse(sessionStorage.getItem(draftKey)||"[]")){
        if(typeof text==="string"&&readings.some(r=>r.id===id))drafts.current.set(id,text);
      }
    }catch{warn(true)}
    ready(true);
    try{
      const ids=JSON.parse(localStorage.getItem(key)||"[]");
      if(Array.isArray(ids))save(readings.filter(r=>ids.includes(r.id)).map(r=>r.id));
    }catch{warn(true)}
    function load(){const i=readings.findIndex(r=>r.id===location.hash.slice(1));choose(i<0?0:i)}
    load();window.addEventListener("hashchange",load);
    return ()=>window.removeEventListener("hashchange",load);
  },[]);
  function passed(){
    const ids=[...new Set([...done,current.id])];
    save(ids);
    try{localStorage.setItem(key,JSON.stringify(ids))}catch{warn(true)}
  }
  const terms=fold(query.trim()).split(/\s+/);
  const pool=catalog.filter(r=>(!level||r.level===level)&&(!topic||r.topic===topic)&&terms.every(t=>r.text.includes(t)));
  const pending=pool.filter(r=>!done.includes(r.id));
  const list=todo?pending:pool;
  const next=pending.find(r=>r.i>index)??pending.find(r=>r.i!==index);
  const active=list.some(r=>r.i===index);
  return <div className="read-code">
    <details className="rc-overview" ref={overview}>
      <summary>Tiến độ theo chuyên đề · {topics.length} nhóm</summary>
      <div>{sections.map(({name,items})=>{
        const remaining=items.filter(item=>!done.includes(item.id));
        const target=remaining[0]??items[0];
        const count=items.length-remaining.length;
        return <button key={name} type="button" aria-label={name+", "+count+"/"+items.length+", "+(remaining.length?"học tiếp":"ôn lại")}
          onClick={()=>{
            filterLevel("");filterTopic(name);filterTodo(false);search("");
            if(overview.current)overview.current.open=false;
            location.hash=target.id;
            requestAnimationFrame(()=>heading.current?.focus());
          }}>
          <strong>{name}</strong><span>{remaining.length?count+"/"+items.length:"✓ Ôn lại"}</span>
          <progress aria-label={name} value={count} max={items.length}/>
        </button>
      })}</div>
    </details>
    <div className="rc-filters">
      <input type="search" aria-label="Tìm bài đọc mã" placeholder="Tìm bài, thuật toán…" value={query} onChange={e=>search(e.target.value)}/>
      <select aria-label="Độ khó" value={level} onChange={e=>filterLevel(e.target.value)}>
        <option value="">Mọi cấp độ</option>
        {["THPT","HSG","ICPC"].map(l=><option key={l}>{l}</option>)}
      </select>
      <select aria-label="Chuyên đề" value={topic} onChange={e=>filterTopic(e.target.value)}>
        <option value="">Mọi chuyên đề</option>
        {topics.map(t=><option key={t}>{t}</option>)}
      </select>
      <label><input type="checkbox" checked={todo} onChange={e=>filterTodo(e.target.checked)}/> Chưa giải</label>
      {(query||level||topic||todo)&&<button onClick={()=>{search("");filterLevel("");filterTopic("");filterTodo(false)}}>Xóa lọc</button>}
    </div>
    <div className="rc-row">
      <select disabled={!list.length} aria-label="Chọn bài đọc mã" value={active?index:""} onChange={e=>location.hash=readings[+e.target.value].id}>
        {!active&&<option disabled value="">{list.length?"Chọn trong "+list.length+" bài":"Không còn bài phù hợp"}</option>}
        {list.map(r=><option key={r.id} value={r.i}>{done.includes(r.id)?"✓ ":""}{r.i+1}. {r.title}</option>)}
      </select>
      <span>Đoán đúng {done.length}/{readings.length}{temporary?" · Lưu tạm":""}</span>
      {next?<a href={"#"+next.id}>Bài chưa giải →</a>:!pending.length&&pool.length>0?<a href="/luyen-python/">Tự viết Python →</a>:null}
    </div>
    <div className="rc-meta" tabIndex={-1} ref={heading}><strong>{current.title}</strong> · {current.level} · {current.topic}
      <span role="status">{list.length} bài phù hợp</span>
    </div>
    {restored&&<LessonPythonTrace key={current.id} initialCode={current.code} reading={current} onCorrect={passed}
      draft={drafts.current.get(current.id)} onEdit={keep}/>}
  </div>
}
