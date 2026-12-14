import {useEffect, useRef, useState} from "react";
import {missions} from "../lib/pythonMissions";
import {LessonPythonTrace} from "./LessonPythonTrace";

const key = "vt-python-passed";
function readPassed(): string[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return missions.filter(m => Array.isArray(data) && data.includes(m.id)).map(m => m.id);
  } catch { return []; }
}

export default function PythonPractice() {
  const [index,setIndex] = useState(0);
  const [passed,setPassed] = useState<string[]>([]);
  const [notice,setNotice] = useState("");
  const [temporary,setTemporary] = useState(false);
  const drafts = useRef(new Map<string,string>());
  const task = missions[index];
  useEffect(()=>{
    function open() {
      const saved = readPassed();
      setPassed(saved);
      const requested = new URLSearchParams(location.search).get("bai");
      const selected = missions.findIndex(m => m.id === requested);
      const next = missions.findIndex(m => !saved.includes(m.id));
      setIndex(selected >= 0 ? selected : Math.max(0,next));
      setNotice("");
    }
    function sync() { setPassed(readPassed()); }
    open();
    window.addEventListener("popstate",open);
    window.addEventListener("storage",sync);
    return ()=>{
      window.removeEventListener("popstate",open);
      window.removeEventListener("storage",sync);
    };
  },[]);
  function choose(i:number) {
    if (index === i) return;
    history.replaceState(null,"","?bai="+task.id);
    history.pushState(null,"","?bai="+missions[i].id);
    setIndex(i);
    setNotice("");
  }
  function complete() {
    const updated = [...new Set([...readPassed(),...passed,task.id])];
    setPassed(updated);
    try { localStorage.setItem(key,JSON.stringify(updated)); }
    catch { setTemporary(true); }
  }
  const next = missions.findIndex(m=>!passed.includes(m.id));
  const url = "/luyen-python/?bai="+task.id;
  async function copy() {
    const link = new URL(url,location.origin).href;
    try {
      await navigator.clipboard.writeText(link);
      setNotice("Đã sao chép đường dẫn bài tập.");
    } catch { setNotice(link); }
  }
  return <div className="practice">
    <div className="mission-track" aria-label="Chọn bài tập" role="group">
      {missions.map((m,i)=><button key={m.id} onClick={()=>choose(i)} aria-pressed={i===index}>
        {passed.includes(m.id)?"✓":i+1} {m.name}
      </button>)}
    </div>
    <article key={task.id}>
      <small>Đã giải {passed.length}/{missions.length} bài{temporary && " · Lưu tạm trong lượt này"}</small>
      <h2>{task.name}</h2>
      <p>{task.prompt}</p>
      <div className="sample"><span>Đầu vào <code>{task.tests[0][0]}</code></span><span>Đầu ra <code>{task.tests[0][1]}</code></span></div>
      <details><summary>Gợi ý của Bíp</summary>{task.hint}</details>
      <LessonPythonTrace initialCode={task.code} mission={task} draft={drafts.current.get(task.id)}
        onEdit={code=>drafts.current.set(task.id,code)} onPass={complete}/>
      <div className="after-code">
        {passed.includes(task.id) && next>=0 && <button onClick={()=>choose(next)}>Luyện tiếp · {missions[next].name} →</button>}
        <a href={"/bai-hoc/"+task.lesson+"/"}>Ôn kiến thức</a>
        <button onClick={copy}>Sao chép liên kết cho lớp</button>
        <a href="/ngoai-tuyen/?lop=python#goi">Tải gói Python</a>
      </div>
      <p role="status">{notice}</p>
      {next<0 && <strong>Bạn đã sửa thành công cả 8 chương trình!</strong>}
    </article>
  </div>;
}
