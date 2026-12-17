import {useEffect, useRef, useState} from "react";
import {LessonPythonTrace} from "./LessonPythonTrace";
import ClinicBip from "./ClinicBip";
import {deleteProject, listProjects, saveProject, type PlayProject} from "../lib/playProjects";
import "./python-studio.css";

import {templates} from "../lib/studioTemplates";
import StudioGallery from "./StudioGallery";
import {workshops} from "../lib/workshopData";
import WorkshopCheck from "./WorkshopCheck";
import {WorkshopCatalog,WorkshopBrief} from "./WorkshopGuide";
import {loadPractice} from "../lib/loadPractice";
import type {pythonPractice} from "../lib/pythonPractice";
type Practice = NonNullable<ReturnType<typeof pythonPractice>>;
type Program = Pick<PlayProject,"code"|"input"|"name"|"workshop">;
const draftKey="vt-python-studio-draft";
const scope=()=>location.hash.startsWith("#hoc=")?location.hash:"";
function validProgram(p:Program){
  const step=p?.workshop;
  return typeof p?.name==="string" && p.name.length<=60 &&
    typeof p.code==="string" && p.code.length<=12000 &&
    typeof p.input==="string" && p.input.length<=4000 &&
    (!step || workshops.some(w=>w.id===step.id &&
      Number.isInteger(step.completed) && step.completed>=0 && step.completed<=w.steps.length));
}
const blank = {name:"Dự án mới",code:"",input:""};
const same = (a:Program,b:Program)=>a.name===b.name && a.code===b.code && a.input===b.input
  && a.workshop?.id===b.workshop?.id && a.workshop?.completed===b.workshop?.completed;

export default function PythonStudio(){
  const [base,setBase]=useState<Program|PlayProject>(templates[0]);
  const [program,setProgram]=useState<Program>(templates[0]);
  const [trace,setTrace]=useState<"wait"|"run"|"debug"|"review"|"finish"|null>(null);
  const [hydrated,setHydrated]=useState(false);
  const [revision,setRevision]=useState(0);
  const [practice,setPractice]=useState<Practice>();
  const [browse,setBrowse]=useState(false);
  const [guided,setGuided]=useState(false);
  const guide=workshops.find(w=>w.id===program.workshop?.id);
  const completed=program.workshop?.completed??0;
  const step=guide?.steps[completed];
  const [projects,setProjects]=useState<PlayProject[]>([]);
  const [notice,setNotice]=useState("");
  const [error,setError]=useState("");
  const picker=useRef<HTMLInputElement>(null);
  const desk=useRef<HTMLDivElement>(null);
  const current="id" in base ? base : undefined;
  const dirty=!same(program,base);
  function refresh(){
    try {setProjects(listProjects());setError("")}
    catch {setError("Không đọc được bộ nhớ trình duyệt. Bạn vẫn có thể tải tệp .py.")}
  }
  useEffect(()=>{
    refresh();
    let active=true;
    loadPractice<Practice>("python").then(ctx=>{
      if(!active)return;
      setHydrated(true);
      if(ctx)setPractice(ctx.data);
      try {
        const saved=JSON.parse(sessionStorage.getItem(draftKey)??"null");
        if(saved?.scope===scope() && validProgram(saved.program) && validProgram(saved.base)){
          setProgram(saved.program);
          setBase(saved.base);
          setRevision(v=>v+1);
          setNotice("Đã mở lại bản nháp trong thẻ này.");
          return;
        }
      } catch { /* An unavailable session store leaves manual saving intact. */ }
      if(!ctx)return;
      const {name,code,input}=ctx.data;
      // A lesson is an unsaved copy, never an existing project or a workshop.
      setBase({name,code,input});
      setProgram({name,code,input});
      setRevision(v=>v+1);
    }).catch(()=>{if(active)setError("Chưa mở được ví dụ từ bài học.")});
    function showGuide(){
      if(location.hash==="#du-an"){setGuided(true);setBrowse(false)}
    }
    showGuide();
    window.addEventListener("hashchange",showGuide);
    window.addEventListener("storage",refresh);
    return ()=>{active=false;window.removeEventListener("storage",refresh);window.removeEventListener("hashchange",showGuide)};
  },[]);
  useEffect(()=>{
    if(!hydrated)return;
    try {
      if(dirty){
        sessionStorage.setItem(draftKey,JSON.stringify({scope:scope(),program,base}));
        return;
      }
      if(JSON.parse(sessionStorage.getItem(draftKey)??"null")?.scope===scope())sessionStorage.removeItem(draftKey);
    } catch { /* Preserve the exit warning if the browser blocks draft storage. */ }
    if(!dirty)return;
    function guard(e:BeforeUnloadEvent){e.preventDefault()}
    window.addEventListener("beforeunload",guard);
    return ()=>window.removeEventListener("beforeunload",guard);
  },[dirty,program,base,hydrated]);
  function edit(change:Partial<Program>){
    setProgram(prev=>({...prev,...change}));
    setNotice("");
  }
  function open(next:Program|PlayProject,force=false){
    if(!force && dirty && !confirm("Bỏ thay đổi chưa lưu và mở chương trình khác?"))return;
    setBrowse(false);setBase(next);setProgram(next);setRevision(v=>v+1);setNotice("");setError("");
    setGuided(false);
    if(location.hash==="#du-an")history.replaceState(null,"",location.pathname+location.search);
    requestAnimationFrame(()=>{
      if(next.workshop)desk.current?.querySelector<HTMLElement>(".ws-brief")?.focus();
      else desk.current?.querySelector<HTMLTextAreaElement>(".trace-editor")?.focus();
    });
  }
  function unchanged(project:PlayProject){
    const latest=listProjects().find(p=>p.id===project.id);
    if(latest && latest.updated===project.updated && same(latest,project))return true;
    refresh();
    setError("Dự án đã thay đổi hoặc bị xóa ở nơi khác. Hãy lưu bản sao để giữ mã hiện tại.");
    return false;
  }
  function save(copy=false){
    try {
      const name=program.name.trim();
      if(!name){setError("Hãy đặt tên cho dự án.");return}
      if(current && !copy && !unchanged(current))return;
      const next:PlayProject={code:program.code,input:program.input,workshop:program.workshop,
        id:!copy && current ? current.id : crypto.randomUUID(),
        name:copy?name.slice(0,50)+" (bản sao)":name,updated:Date.now()};
      saveProject(next);setBase(next);setProgram(next);refresh();setNotice("Đã lưu trên máy");
    } catch(e){setError(e instanceof Error?e.message:"Chưa lưu được. Hãy tải tệp .py.")}
  }
  function remove(){
    if(!current || !confirm("Xóa “"+current.name+"” khỏi máy và đóng cả phần đang sửa?"))return;
    try {
      if(!unchanged(current))return;
      deleteProject(current.id);open(blank,true);refresh();setNotice("Đã xóa dự án")
    }
    catch {setError("Không thể xóa dự án trên máy.")}
  }
  async function load(file:File){
    try{
      if(!/\.py$/i.test(file.name)||file.size>48000)throw Error();
      const code=new TextDecoder("utf-8",{fatal:true}).decode(await file.arrayBuffer()).replace(/\r\n?/g,"\n");
      if(code.length>12000 || code.includes("\0"))throw Error();
      open({code,input:"",name:file.name.slice(0,-3).slice(0,60)||blank.name});
    }catch{setError("Hãy chọn tệp .py mã hóa UTF-8, tối đa 12.000 ký tự.")}
  }
  function download(){
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([program.code],{type:"text/plain;charset=utf-8"}));
    a.download=(program.name.trim().replace(/[\\/:*?"<>|]/g,"-")||"python")+".py";
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  return <div className="studio">
    <header className="studio-intro">
      <ClinicBip pose={error?"encourage":trace??(notice?"correct":dirty?"type":browse||guided?"read":"hello")}/>
      <div><a href="/luyen-python/">← Luyện Python</a>
      <h1>Sân chơi Python</h1>
      <p>Chọn “Chạy ngay” để xem đầu ra hoặc “Từng bước” để theo dõi biến.</p></div>
    </header>
    <div className="studio-row">
      <button className="studio-new" onClick={()=>open(blank)}>＋ Tạo mới</button>
      {practice&&<button onClick={()=>open({name:practice.name,code:practice.code,input:practice.input})}>Mở lại ví dụ</button>}
      <button onClick={()=>picker.current?.click()}>Mở tệp .py</button>
      <input hidden ref={picker} type="file" accept=".py" aria-label="Chọn tệp Python" onChange={e=>{
        const file=e.target.files?.[0];e.target.value="";if(file)void load(file);
      }}/>
      <button aria-expanded={browse} aria-controls="studio-gallery" onClick={()=>{setBrowse(!browse);setGuided(false)}}>Kho mẫu · {templates.length} {browse?"▴":"▾"}</button>
      <button id="du-an" className="studio-save" aria-expanded={guided} onClick={()=>{setGuided(!guided);setBrowse(false)}}>Dự án từng bước</button>
    </div>
    {guided&&<WorkshopCatalog projects={projects} select={open}/>}
    <StudioGallery visible={browse} choose={open} active={base}/>
    {projects.length>0 && <details className="studio-shelf">
      <summary>Dự án trên máy · {projects.length}</summary>
      <div>{projects.map(p=><button key={p.id} aria-current={current?.id===p.id?"true":undefined} onClick={()=>open(p)}>
        <strong>{p.name}</strong><small>{p.workshop&&p.workshop.completed+"/3 chặng · "}{new Date(p.updated).toLocaleString("vi-VN")}</small>
      </button>)}</div>
    </details>}
    <div className="studio-desk" ref={desk} onKeyDown={e=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){e.preventDefault();save()}
    }}>
      <div className="studio-row">
        <input aria-label="Tên dự án" maxLength={60} value={program.name} placeholder="Tên dự án" onChange={e=>edit({name:e.target.value})}/>
        <button className="studio-save" onClick={()=>save()} title="Ctrl / ⌘ + S">Lưu dự án</button>
        {current && <button onClick={()=>save(true)}>Lưu bản sao</button>}
        <button disabled={!program.code} onClick={download}>Tải .py</button>
        {current && <button onClick={remove}>Xóa</button>}
      </div>
      <small role="status">{notice||(dirty?"● Có thay đổi chưa lưu":current?"Đã lưu trên máy":"Chưa lưu trên máy")}</small>
      {"idea" in base && <p className="studio-idea"><strong>Bíp gợi ý</strong> {String(base.idea)}</p>}
      {error && <p role="alert">{error}</p>}
      {guide&&<WorkshopBrief key={revision+":"+completed} guide={guide} completed={completed}/>}
      <LessonPythonTrace onTraceState={setTrace} key={revision} initialCode={base.code} onEdit={code=>edit({code})}
        draft={program.code}
        editorTools={guide&&step?source=><WorkshopCheck key={completed} code={source} tests={step.tests} onPass={()=>{
          edit({workshop:{id:guide.id,completed:completed+1}});
          requestAnimationFrame(()=>desk.current?.querySelector<HTMLElement>(".ws-brief")?.focus());
        }}/>:undefined}
        playground={{input:program.input,onInput:input=>edit({input})}}/>
    </div>
    <p className="studio-note">Xem tối đa 400 bước. Hãy lưu dự án trước khi đóng thẻ. Dự án gồm mã và dữ liệu nhập, lưu riêng trong trình duyệt này. <a href="/ho-so/">Hồ sơ sản phẩm</a> · <a href="/goc-hoc-tap/">Sao lưu</a> · <a href="/ngoai-tuyen/?lop=python#goi">Tải gói Python để dùng offline</a></p>
  </div>
}
