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
  const [files,list]=useState<SiteFile[]>([]);
  const [practice,setPractice]=useState<Practice|null>(null);
  const [message,say]=useState("");
  const current="id" in base?base:undefined;
  const dirty=site!==base;
  function refresh(){try{list(read())}catch{say("Không đọc được kho dự án. Bạn vẫn có thể tải HTML.")}}
  useEffect(()=>{refresh();window.addEventListener("storage",refresh);return ()=>window.removeEventListener("storage",refresh)},[]);
  function openPractice(p:Practice){
    if(dirty&&!confirm("Bỏ phần chưa lưu và mở lại ví dụ?"))return;
    // A lesson always opens as a new, unsaved document.
    reset(p.site);edit(p.site);switchTab(p.tab);
    auto(false);show(null);say("Mã mẫu đã sẵn sàng. Nhấn Chạy để xem kết quả.");
  }
  useEffect(()=>{
    let active=true;
    loadPractice<Practice>("web").then(ctx=>{
      if(active&&ctx){setPractice(ctx.data);openPractice(ctx.data)}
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
  function open(next:Site|SiteFile){
    if(dirty&&!confirm("Bỏ phần chưa lưu và mở trang khác?"))return;
    reset(next);edit(next);say("");switchTab("html");
    const trusted=!("id" in next);
    auto(trusted);show(trusted?next:null);restart(v=>v+1);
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
        edit(blank);reset(blank);show(null);auto(false);say("Đã xóa dự án.");return;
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
    <div className="web-actions">
      <button onClick={()=>open(blank)}>＋ Tạo mới</button>
      {practice&&<button onClick={()=>openPractice(practice)}>Mở lại ví dụ</button>}
      <select aria-label="Mẫu trang web" value="" onChange={e=>open(samples[+e.target.value])}><option value="" disabled>Thử mẫu…</option>{samples.map((s,i)=><option key={i} value={i}>{s.name}</option>)}</select>
      {!!files.length&&<select aria-label="Dự án đã lưu" value="" onChange={e=>open(files[+e.target.value])}><option disabled value="">Trên máy · {files.length}</option>{files.map((f,i)=><option key={f.id} value={i}>{f.name}</option>)}</select>}
      <input aria-label="Tên dự án" maxLength={60} value={site.name} onChange={e=>{say("");edit({...site,name:e.target.value})}}/>
      <button onClick={()=>store("save")}>Lưu</button>
      {current&&<><button onClick={()=>store("copy")}>Lưu bản sao</button><button onClick={()=>store("remove")}>Xóa</button></>}
      <button onClick={download}>Tải HTML</button>
    </div>
    <p role="status">{message||(dirty?"● Chưa lưu":"Dự án lưu trên trình duyệt này.")}</p>
    <div className="web-split">
      <section><div className="web-actions">{(Object.keys(tabs) as (keyof typeof tabs)[]).map(k=><button key={k} aria-pressed={tab===k} onClick={()=>switchTab(k)}>{tabs[k]}</button>)}</div>
        <textarea key={tab} aria-label={"Mã "+tabs[tab]} spellCheck={false} autoCorrect="off" autoCapitalize="off" maxLength={16000} value={site[tab]} onChange={e=>{say("");edit({...site,[tab]:e.target.value})}}/>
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
