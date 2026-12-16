import {useEffect, useRef, useState} from "react";
import type {Mission} from "../lib/pythonMissions";
import {PythonJudge} from "./PythonJudge";
import {LessonPythonTrace} from "./LessonPythonTrace";
import {draftId,readDrafts} from "../lib/practiceDrafts";

const key = "vt-python-passed";
function readPassed(missions: Mission[]): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return missions.filter(m => Array.isArray(data) && data.includes(m.id)).map(m => m.id);
  } catch { return []; }
}
const normalize = (s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d");
const size = 6;
const link = (id:string,blank:boolean)=>"?bai="+id+(blank?"&tu-viet=1":"");

export default function PythonPractice({missions}:{missions:Mission[]}) {
  const [task,setTask] = useState(missions[0]);
  const [passed,setPassed] = useState<string[]>([]);
  const [notice,setNotice] = useState("");
  const [temporary,setTemporary] = useState(false);
  const [blank,setBlank] = useState(false);
  const [query,search] = useState("");
  const [level,setLevel] = useState("");
  const [topic,setTopic] = useState("");
  const [todo,onlyTodo] = useState(false);
  const [page,setPage] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const drafts = useRef(new Map<string,string>());
  const [savedCode,setSavedCode] = useState(new Map<string,string>());
  const [revision,setRevision] = useState(0);
  const [warning,setWarning] = useState("");
  const savedKey = draftId(task.id,blank);
  const snapshot = savedCode.get(savedKey);
  const draftKey = link(task.id,blank);
  useEffect(()=>{
    function sync() { setPassed(readPassed(missions)); setSavedCode(readDrafts()); }
    function open() {
      setWarning("");
      const saved = readPassed(missions);
      const params = new URLSearchParams(location.search);
      const selected = missions.find(m=>m.id===params.get("bai"));
      const current = selected ?? missions.find(m=>!saved.includes(m.id)) ?? missions[0];
      setTask(current);
      setBlank(!current.code || params.get("tu-viet")==="1");
      setPage(Math.floor(missions.indexOf(current)/size));
      search(""); setLevel(""); setTopic(""); onlyTodo(false);
      setNotice(params.has("bai") && !selected ? "Không tìm thấy mã bài. Bíp đã mở bài gợi ý." : "");
    }
    sync(); open();
    window.addEventListener("popstate",open);
    window.addEventListener("storage",sync);
    return ()=>{
      window.removeEventListener("popstate",open);
      window.removeEventListener("storage",sync);
    };
  },[missions]);

  function choose(m:Mission,write=blank) {
    setWarning("");
    if(!m.code) write=true;
    if(task!==m) {
      history.replaceState(null,"",draftKey);
      history.pushState(null,"",link(m.id,write));
    } else history.replaceState(null,"",link(m.id,write));
    setTask(m); setBlank(write); setNotice("");
    requestAnimationFrame(()=>heading.current?.focus());
  }
  function persist(code?:string) {
    try {
      if ((localStorage.getItem(savedKey) ?? undefined) !== snapshot) {
        setSavedCode(readDrafts());
        setWarning("Bản nháp đã đổi ở tab khác. Hãy kiểm tra lại.");
        return;
      }
      if (code===undefined) {
        if (!confirm("Xóa bản nháp trên máy? Mã đang sửa vẫn còn trong trang này.")) return;
        localStorage.removeItem(savedKey);
      } else {
        if (snapshot && !confirm("Ghi đè bản nháp đã lưu trên máy?")) return;
        localStorage.setItem(savedKey,code);
      }
      setSavedCode(readDrafts());
      setWarning("");
    } catch { setWarning("Không thể lưu thay đổi trên máy. Bạn có thể tải tệp .py."); }
  }
  function resume(m:Mission,write:boolean,code:string) {
    const target=link(m.id,write);
    const editing=drafts.current.get(target);
    if(editing!==undefined && editing!==code && editing!==(write?"":m.code)
        && !confirm("Thay mã đang sửa của bài này bằng bản nháp đã lưu?")) return;
    drafts.current.set(target,code);
    setRevision(v=>v+1);
    search(""); setLevel(""); setTopic(""); onlyTodo(false);
    setPage(Math.floor(missions.indexOf(m)/size));
    choose(m,write);
  }
  function download(code:string) {
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([code],{type:"text/plain;charset=utf-8"}));
    a.download=task.id+(blank?"-viet":"-sua")+".py";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  function complete() {
    const updated = [...new Set([...readPassed(missions),...passed,task.id])];
    setPassed(updated);
    try { localStorage.setItem(key,JSON.stringify(updated)); }
    catch { setTemporary(true); }
  }
  async function copy() {
    const url = new URL(draftKey,location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Đã sao chép liên kết bài tập.");
    } catch { setNotice(url); }
  }
  const done = new Set(passed);
  const needle = normalize(query.trim());
  const group = missions.filter(m=>!level || m.level===level);
  const topics = [...new Set(group.map(m=>m.topic))].sort((a,b)=>a.localeCompare(b,"vi"));
  const filtered = group.filter(m=>(!topic || m.topic===topic) && (!todo || !done.has(m.id)) &&
    (!needle || normalize([m.name,m.topic,m.id,m.prompt,m.lesson].join(" ")).includes(needle)));
  const pages = Math.ceil(filtered.length/size);
  const current = Math.max(0,Math.min(page,pages-1));
  const pending = filtered.filter(m=>!done.has(m.id));
  const position = missions.indexOf(task);
  const shelf=missions.flatMap(m=>(m.code?[false,true]:[true]).flatMap(write=>{
    const code=savedCode.get(draftId(m.id,write));
    return code?[{m,write,code}]:[];
  }));
  const next = pending.find(m=>m.topic===task.topic && m.level===task.level && missions.indexOf(m)>position)
    ?? pending.find(m=>missions.indexOf(m)>position) ?? pending[0];
  return <div>
    {shelf.length>0 && <details className="draft-shelf">
      <summary>Bản nháp trên máy · {shelf.length}</summary>
      <div className="mission-track catalog">{shelf.map(({m,write,code})=>
        <button key={link(m.id,write)} onClick={()=>resume(m,write,code)}>
          <span>{write?"Tự viết":"Sửa lỗi"} · {m.level}</span>{m.name}
        </button>)}</div>
    </details>}
    <div className="practice-filters">
      <input type="search" aria-label="Tìm bài Python" placeholder="Tìm bài, thuật toán…" value={query} onChange={e=>{search(e.target.value);setPage(0)}}/>
      <select aria-label="Cấp độ" value={level} onChange={e=>{setLevel(e.target.value);setTopic("");setPage(0)}}>
        <option value="">Mọi cấp độ</option>
        {["Cơ bản","THPT","HSG","ICPC"].map(l=><option key={l}>{l}</option>)}
      </select>
      <select aria-label="Chuyên đề" value={topic} onChange={e=>{setTopic(e.target.value);setPage(0)}}>
        <option value="">Mọi chuyên đề</option>
        {topics.map(t=><option key={t}>{t}</option>)}
      </select>
      <label><input type="checkbox" checked={todo} onChange={e=>{onlyTodo(e.target.checked);setPage(0)}}/> Chưa giải</label>
    </div>
    <div className="mission-track catalog" aria-label="Chọn bài tập" role="group">
      {filtered.slice(current*size,current*size+size).map(m=><button key={m.id} onClick={()=>choose(m)} aria-pressed={m===task}>
        <span>{done.has(m.id)?"✓ Đã giải · ":""}{m.level} · {m.topic}</span>{m.name}
      </button>)}
    </div>
    <div className="mission-track pager">
      <span role="status">{pages ? filtered.length+" bài · Trang "+(current+1)+"/"+pages : "Không có bài phù hợp"}</span>
      {pages>1 && <>
        <button disabled={!current} aria-label="Trang trước" onClick={()=>setPage(current-1)}>←</button>
        <button disabled={current===pages-1} aria-label="Trang sau" onClick={()=>setPage(current+1)}>→</button>
      </>}
      {(query||level||topic||todo) && <button onClick={()=>{search("");setTopic("");setLevel("");onlyTodo(false);setPage(0)}}>Xóa lọc</button>}
    </div>
    <article>
      <small>Đã giải {passed.length}/{missions.length} bài{temporary && " · Lưu tạm trong lượt này"}</small>
      <progress aria-label="Tiến độ luyện Python" value={passed.length} max={missions.length}/>
      <h2 tabIndex={-1} ref={heading}>{task.name}</h2>
      <b>{task.level} · {task.topic}{done.has(task.id) && " · ✓ Đã giải"}</b>
      <p>{task.prompt}</p>
      <div className="sample"><span>Đầu vào <code>{task.tests[0][0]}</code></span><span>Đầu ra <code>{task.tests[0][1]}</code></span></div>
      <details key={task.id}><summary>Gợi ý của Bíp</summary>{task.hint}</details>
      {task.code ? <div className="mission-track" role="group" aria-label="Cách luyện">
        <button aria-pressed={!blank} onClick={()=>choose(task,false)}>Sửa lỗi</button>
        <button aria-pressed={blank} onClick={()=>choose(task,true)}>Tự viết</button>
      </div> : <p>Đề thi thử · Tự viết lời giải Python</p>}
      <LessonPythonTrace Judge={PythonJudge} key={draftKey+":"+revision} initialCode={blank?"":task.code} mission={task} draft={drafts.current.get(draftKey)}
        editorTools={source=><div className="draft-tools">
          <button disabled={!source.trim()||source===snapshot} onClick={()=>persist(source)}>{snapshot?"Cập nhật nháp":"Lưu nháp trên máy"}</button>
          <button disabled={!source.trim()} onClick={()=>download(source)}>Tải .py</button>
          {snapshot && <>
            {source!==snapshot && <button onClick={()=>resume(task,blank,snapshot)}>Mở bản nháp</button>}
            <button onClick={()=>persist()}>Xóa nháp</button>
          </>}
          <span role="status">{warning || (snapshot===source?"✓ Đã lưu trên máy":snapshot?"Mã khác bản đã lưu":"")}</span>
        </div>}
        onEdit={code=>drafts.current.set(draftKey,code)} onPass={complete}/>
      <div className="after-code">
        {done.has(task.id) && next && <button onClick={()=>{setPage(Math.floor(filtered.indexOf(next)/size));choose(next)}}>Luyện tiếp · {next.name} →</button>}
        <a href={"/bai-hoc/"+task.lesson+"/"}>Ôn kiến thức</a>
        <button onClick={copy}>Chép liên kết</button>
        <a href="/ngoai-tuyen/?lop=python#goi">Tải gói Python</a>
      </div>
      <p role="status">{notice}</p>
      {passed.length===missions.length && <strong>Bạn đã giải trọn bộ {missions.length} bài!</strong>}
    </article>
  </div>;
}
