import StudioPath from "./StudioPath";
import {useEffect,useRef,useState} from "react";
import {loadPractice} from "../lib/loadPractice";
import type {webPractice} from "../lib/webPractice";
import {webKey,validSites,type Site,type SiteFile} from "../lib/webProjects";
import frame from "../lib/webFrame.html?raw";
import "./web-studio.css";

const theme="body { margin: 0; padding: 24px; background: #e0f6e9; color: #133e36; font: 18px system-ui; text-align: center; }\nmain { margin: 20px auto; max-width: 340px; background: white; border-radius: 28px; padding: 22px; box-shadow: 0 7px #aadcca; }\nbutton { padding: 12px 20px; background: #175849; color: white; border: none; border-radius: 14px; font: inherit; cursor: pointer; }";
const samples:Site[]=[
  {name:"Vườn của Bíp",html:'<main>\n  <div id="tree">🌱</div>\n  <h1>Vườn của Bíp</h1>\n  <p id="note">Hãy tưới cây mỗi ngày!</p>\n  <button>Tưới cây 💧</button>\n</main>',css:theme+"\n#tree { font-size: 74px; }",
    js:'let water = 0;\nconst tree = document.querySelector("#tree");\ndocument.querySelector("button").onclick = () => {\n  water++;\n  tree.textContent = water >= 3 ? "🌳" : "🌿";\n  document.querySelector("#note").textContent = "Đã tưới " + water + " lần";\n  console.log("Số lần tưới", water);\n};'},
  {name:"Thẻ câu lạc bộ",html:'<main>\n  <h1>🪐 CLB Thiên văn</h1>\n  <p>Thứ sáu · 17 giờ</p>\n  <button>Đổi chủ đề</button>\n</main>',css:theme+"\n.night { background: #231944; }\n.night main { background: #382874; color: #fff; }",js:'document.querySelector("button").onclick = () => {\n  document.body.classList.toggle("night");\n};'},
  {name:"Bảng môn học",html:'<h1>Tuần này học gì?</h1>\n<section>\n  <div>Tin học</div>\n  <div>Toán</div>\n  <div>Vật lí</div>\n</section>',css:theme+'\nsection { display: grid; gap: 8px; grid-template-columns: repeat(3, 1fr); }\ndiv { background: #fff; padding: 20px; border-radius: 16px; }\n@media (max-width: 400px) {\n  section { grid-template-columns: 1fr; }\n}',js:'console.log("Chiều rộng", window.innerWidth);'},
  {name:"Danh sách việc làm",html:'<main>\n  <h1>Việc hôm nay</h1>\n  <input placeholder="Tên việc">\n  <button>Thêm</button>\n  <ul></ul>\n</main>',css:theme+"\ninput { font: inherit; padding: 10px; width: 55%; }\nli { text-align: left; }",js:'const box = document.querySelector("input");\ndocument.querySelector("button").onclick = () => {\n  if (!box.value.trim()) return;\n  const item = document.createElement("li");\n  item.textContent = box.value;\n  document.querySelector("ul").append(item);\n  box.value = "";\n};'}
];
const blank={name:"Trang mới",html:"",css:"",js:""};
const tabs={html:"HTML",css:"CSS",js:"JavaScript"};
type Practice=NonNullable<ReturnType<typeof webPractice>>;
function read():SiteFile[]{
  const data=JSON.parse(localStorage.getItem(webKey)??"[]");
  if(!validSites(data))throw Error();
  return data;
}
function Preview({site}:{site:Site}){
  const box=useRef<HTMLIFrameElement>(null);
  const [logs,log]=useState<string[]>([]);
  const [status,set]=useState("Đang mở…");
  useEffect(()=>{
    const el=box.current!;
    let port:MessagePort|undefined;
    const timer=setTimeout(()=>set("Chưa mở được. Hãy cập nhật ứng dụng và tải lại trang."),8000);
    function ready(e:MessageEvent){
      if(port||e.source!==el.contentWindow||e.origin!=="null"||e.data!=="vt-preview-ready"||!e.ports[0])return;
      clearTimeout(timer);set("");port=e.ports[0];
      port.onmessage=({data})=>log(prev=>[...prev,data.kind+" · "+data.text].slice(-40));
      port.postMessage({html:site.html,css:site.css,js:site.js});
    }
    function load(){
      if(port)return;
      if(import.meta.env.DEV)el.srcdoc=frame;
      else if(navigator.serviceWorker?.controller)el.src="/__web-preview/";
    }
    window.addEventListener("message",ready);
    navigator.serviceWorker?.addEventListener("controllerchange",load);
    load();
    return ()=>{clearTimeout(timer);port?.close();window.removeEventListener("message",ready);navigator.serviceWorker?.removeEventListener("controllerchange",load)};
  },[site]);
  return <>{status&&<p role="status">{status}</p>}
    {/* In production the worker response applies CSP sandbox. An opaque request
        from an iframe sandbox attribute would bypass the offline worker. */}
    <iframe ref={box} title="Trang web của bạn" sandbox={import.meta.env.DEV?"allow-scripts":undefined} referrerPolicy="no-referrer"/>
    <pre role="log">{logs.join("\n")||"Console · Chưa có thông báo"}</pre></>;
}
export default function WebStudio(){
  const [base,reset]=useState<Site|SiteFile>(samples[0]);
  const [site,edit]=useState<Site>(samples[0]);
  const [tab,switchTab]=useState<keyof typeof tabs>("html");
  const [preview,show]=useState<Site|null>(samples[0]);
  const [version,restart]=useState(0);
  const [live,auto]=useState(true);
  const [phone,narrow]=useState(false);
  const gutter=useRef<HTMLPreElement>(null);
  const [files,list]=useState<SiteFile[]>([]);
  const [practice,setPractice]=useState<Practice|null>(null);
  const [message,say]=useState("");
  const [pending,propose]=useState<{next:Site|SiteFile;tab:keyof typeof tabs;imported?:boolean}|null>(null);
  const [previous,remember]=useState<{site:Site;base:Site|SiteFile;tab:keyof typeof tabs}|null>(null);
  const current="id" in base?base:undefined;
  const dirty=site!==base;
  function refresh(){try{list(read())}catch{say("Không đọc được kho dự án. Bạn vẫn có thể tải HTML.")}}
  useEffect(()=>{refresh();window.addEventListener("storage",refresh);return ()=>window.removeEventListener("storage",refresh)},[]);
  const changed=useRef(false);
  function openPractice(p:Practice){
    propose({next:p.site,tab:p.tab});
  }
  useEffect(()=>{
    let active=true;
    loadPractice<Practice>("web").then(ctx=>{
      if(active&&ctx){
        setPractice(ctx.data);
        if(changed.current)openPractice(ctx.data);
        else replaceSite(ctx.data.site,ctx.data.tab,false);
      }
    }).catch(()=>{if(active)say("Chưa mở được ví dụ từ bài học.")});
    return ()=>{active=false};
  },[]);
  useEffect(()=>{
    if(!dirty)return;
    const guard=(e:BeforeUnloadEvent)=>e.preventDefault();
    window.addEventListener("beforeunload",guard);
    return ()=>window.removeEventListener("beforeunload",guard);
  },[dirty]);
  useEffect(()=>{
    if(!live)return;
    const t=setTimeout(()=>show(site),550);
    return ()=>clearTimeout(t);
  },[live,site.html,site.css,site.js]);
  function replaceSite(next:Site|SiteFile,selected:keyof typeof tabs,run:boolean,imported=false){
    changed.current=true;
    remember({site,base,tab});
    reset(imported?blank:next);edit(next);switchTab(selected);propose(null);
    auto(run);show(run?next:null);restart(v=>v+1);
    say(run?"":"Đã mở mã. Nhấn Chạy để xem kết quả.");
  }
  function open(next:Site|SiteFile){
    changed.current=true;
    if(!dirty&&"id" in next)replaceSite(next,"html",false);
    else propose({next,tab:"html"});
  }
  function undo(){
    if(!previous||dirty&&!confirm("Bỏ các chỉnh sửa vừa thực hiện để khôi phục trang trước?"))return;
    reset(previous.base);edit(previous.site);switchTab(previous.tab);
    auto(false);show(null);remember(null);propose(null);say("Đã khôi phục mã trước khi đổi trang.");
  }
  async function importSite(file:File){
    try{
      if(file.size>320000)throw Error();
      const {name,html,css,js}=JSON.parse(await file.text());
      const next={name,html,css,js};
      if(!validSites([{...next,id:crypto.randomUUID()}]))throw Error();
      propose({next,tab:"html",imported:true});
    }catch{say("Không mở được tệp này. Chọn bản dự án JSON đã xuất từ Web Studio.")}
  }
  function exportSite(){
    const {name,html,css,js}=site;
    if(!name.trim()){say("Hãy đặt tên dự án.");return}
    const link=document.createElement("a");
    link.href=URL.createObjectURL(new Blob([JSON.stringify({name,html,css,js})],{type:"application/json"}));
    link.download="web-studio.json";link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }
  function store(action:"save"|"copy"|"remove"){
    try{
      const all=read();
      if(action!=="copy"&&current&&JSON.stringify(all.find(p=>p.id===current.id))!==JSON.stringify(current)){
        say("Dự án đã thay đổi ở tab khác. Hãy lưu bản sao.");return;
      }
      const remaining=all.filter(p=>p.id!==current?.id);
      if(action==="remove"){
        if(!confirm("Xóa dự án trên máy và đóng cả phần đang sửa?"))return;
        localStorage.setItem(webKey,JSON.stringify(remaining));list(remaining);
        remember(null);propose(null);edit(blank);reset(blank);show(null);auto(false);say("Đã xóa dự án.");return;
      }
      if(!site.name.trim()){say("Hãy đặt tên dự án.");return}
      const copy=action==="copy";
      const next={...site,name:copy?site.name.trim().slice(0,48)+" (bản sao)":site.name.trim(),id:!copy&&current?current.id:crypto.randomUUID()};
      const items=[next,...(copy?all:remaining)];
      if(!validSites(items)){say("Kho lưu tối đa 40 dự án.");return}
      localStorage.setItem(webKey,JSON.stringify(items));list(items);reset(next);edit(next);say("Đã lưu trên máy.");
    }catch{say("Chưa lưu được thay đổi. Hãy kiểm tra dung lượng hoặc tải HTML.")}
  }
  function download(){
    const a=document.createElement("a");
    const html='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+site.name.replaceAll("&","&amp;").replaceAll("<","&lt;")+'</title><style>'+site.css.replace(/<\/style/gi,"<\\/style")+'</style></head><body>'+site.html+'<script>'+site.js.replace(/<\/script/gi,"<\\/script")+'</script></body></html>';
    a.href=URL.createObjectURL(new Blob([html],{type:"text/html;charset=utf-8"}));
    a.download=(site.name.replace(/[\\/:*?"<>|]/g,"-")||"web")+".html";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  return <div className="web-lab">
    <header><div><small>HTML + CSS + JS</small><h1>Web Studio</h1></div><a href="/bai-hoc/html-css-trang-web/">Học tạo trang web →</a></header>
    <StudioPath kind="web"/>
    <div className="web-actions">
      <button onClick={()=>open(blank)}>＋ Tạo mới</button>
      {practice&&<button onClick={()=>openPractice(practice)}>Mở lại ví dụ</button>}
      <select aria-label="Mẫu trang web" value="" onChange={e=>open(samples[+e.target.value])}><option value="" disabled>Thử mẫu…</option>{samples.map((s,i)=><option key={i} value={i}>{s.name}</option>)}</select>
      {!!files.length&&<select aria-label="Dự án đã lưu" value="" onChange={e=>open(files[+e.target.value])}><option disabled value="">Trên máy · {files.length}</option>{files.map((f,i)=><option key={f.id} value={i}>{f.name}</option>)}</select>}
      <input aria-label="Tên dự án" maxLength={60} value={site.name} onChange={e=>{changed.current=true;say("");edit({...site,name:e.target.value})}}/>
      <button onClick={()=>store("save")}>Lưu</button>
      {current&&<><button onClick={()=>store("copy")}>Lưu bản sao</button><button onClick={()=>store("remove")}>Xóa</button></>}
      <button onClick={download}>Tải HTML</button>
      <button onClick={exportSite}>Xuất dự án</button>
      <label className="web-import">Mở JSON<input type="file" accept=".json" onChange={e=>{
        const file=e.target.files?.[0];e.target.value="";
        if(file){changed.current=true;void importSite(file)}
      }}/></label>
      {previous&&<button onClick={undo}>↶ Hoàn tác đổi trang</button>}
    </div>
    {pending&&<div className="web-switch" role="region" aria-label="Xem thay đổi">
      <strong>{site.name || "Chưa đặt tên"} → {pending.next.name}</strong>
      <p>{dirty?"Có thay đổi chưa lưu. ":""}Số dòng trước và sau khi đổi</p>
      <div className="web-actions">{(Object.keys(tabs) as (keyof typeof tabs)[]).map(k=>
        <span key={k}>{tabs[k]} · {site[k]?site[k].split("\n").length:0} → {pending.next[k]?pending.next[k].split("\n").length:0}</span>)}</div>
      <details><summary>Xem mã sắp mở</summary>{(Object.keys(tabs) as (keyof typeof tabs)[]).map(k=>
        <div key={k}>{tabs[k]}<pre>{pending.next[k]||"(trống)"}</pre></div>)}</details>
      <div className="web-actions">
        <button className="web-run" onClick={()=>replaceSite(pending.next,pending.tab,samples.includes(pending.next),pending.imported)}>Dùng trang này</button>
        <button onClick={()=>propose(null)}>Giữ trang hiện tại</button>
      </div>
    </div>}

    <p role="status">{message||(dirty?"● Chưa lưu":"Dự án lưu trên trình duyệt này.")}</p>
    <div className="web-split">
      <section><div className="web-actions">{(Object.keys(tabs) as (keyof typeof tabs)[]).map(k=><button key={k} aria-pressed={tab===k} onClick={()=>switchTab(k)}>{tabs[k]}</button>)}</div>
        <div className="web-editor" key={tab}>
          <pre ref={gutter} aria-hidden="true">{site[tab].split("\n").map((_,n)=>n+1).join("\n")}</pre>
          <textarea wrap="off" aria-label={"Mã "+tabs[tab]} spellCheck={false} autoCorrect="off" autoCapitalize="off" maxLength={16000} value={site[tab]}
            onScroll={e=>{if(gutter.current)gutter.current.scrollTop=e.currentTarget.scrollTop}}
            onChange={e=>{changed.current=true;say("");edit({...site,[tab]:e.target.value})}}/>
        </div>
        <small>{tab==="html"?"Viết phần thân trang. Đặt mã định kiểu và tương tác ở hai thẻ bên cạnh.":tab==="css"?"Thử đổi màu, kích thước hoặc bố cục.":"Mã chạy sau khi tạo các phần tử HTML. Dùng console.log để theo dõi."}</small>
      </section>
      <section className={phone?"web-phone":""}><div className="web-actions">
        <button className="web-run" onClick={()=>{show(site);restart(v=>v+1);say("")}}>▶ Chạy</button>
        <label><input type="checkbox" checked={live} onChange={e=>auto(e.target.checked)}/> Tự chạy</label>
        <button aria-pressed={phone} onClick={()=>narrow(!phone)}>Điện thoại</button>
        <button disabled={!preview} onClick={()=>{auto(false);show(null)}}>Dừng</button>
      </div>
      {preview?<Preview key={version} site={preview}/>:<p>Đã dừng xem trước. Chỉ chạy mã bạn hiểu và tin tưởng.</p>}
      </section>
    </div>
    <p>Khung xem trước dùng tài nguyên nội bộ, không hỗ trợ tải thư viện ngoài. Tệp HTML tải về chạy độc lập, ngoài khung cách ly.</p>
    <a href="/ho-so/">Giới thiệu trang đã lưu trong Hồ sơ sản phẩm →</a>
  </div>
}
