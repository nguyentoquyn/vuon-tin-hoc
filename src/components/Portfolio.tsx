import {useEffect,useRef,useState} from "react";
import {products,type Product} from "../lib/folioSources";
import {folioKey,kinds,parseFolio,type Folio,type Piece} from "../lib/folioStore";
import {exportFolio} from "../lib/folioExport";
import ClinicBip from "./ClinicBip";
import "./portfolio.css";

const empty:Folio={title:"Sản phẩm của tôi",items:[]};
const icons={python:"Py",web:"</>",sql:"SQL",logic:"01",data:"Σ",other:"✦"};
function Files({item}:{item:Pick<Piece,"files">}){
  return <>{item.files.map((file,i)=><details key={i}><summary>{file.name}</summary><pre>{file.text}</pre></details>)}</>;
}
function Card({item}:{item:Piece}){
  return <>
    <div className="pf-art" data-kind={item.kind} aria-hidden="true"><b>{icons[item.kind]}</b></div>
    <small>{kinds[item.kind]}{item.files.length>0&&" · "+item.files.length+" tệp"}</small>
    <h3>{item.title}</h3><p className="pf-note">{item.note}</p>
    <Files item={item}/>
  </>;
}
export default function Portfolio(){
  const [folio,set]=useState(empty);
  const [sources,collect]=useState<Product[]>([]);
  const [draft,edit]=useState<Piece>();
  const [picked,choose]=useState<string[]>([]);
  const [title,rename]=useState(empty.title);
  const [message,say]=useState("");
  const [ready,init]=useState(false);
  const [slide,go]=useState(0);
  const [include,attach]=useState(false);
  const snapshot=useRef<string|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const selected=folio.items.filter(p=>picked.includes(p.id)).map(p=>include?p:{...p,files:[]});
  const existing=folio.items.some(p=>p.id===draft?.id);
  function sync(){
    try{
      const raw=localStorage.getItem(folioKey);
      const value=raw===null?empty:parseFolio(raw);
      snapshot.current=raw;set(value);rename(value.title);init(true);
    }catch{say("Chưa mở được hồ sơ. Hãy kiểm tra quyền lưu hoặc khôi phục từ bản sao.");init(false)}
  }
  function refresh(){
    try{collect(products())}catch{say("Không đọc được một số dự án trên máy.")}
  }
  useEffect(()=>{
    sync();refresh();
    function changed(e:StorageEvent){
      if(!e.key||e.key===folioKey){
        dialog.current?.close();choose([]);sync();say("Hồ sơ đã thay đổi ở thẻ khác. Kiểm tra lại trước khi lưu.");
      }
      refresh();
    }
    window.addEventListener("storage",changed);
    return ()=>window.removeEventListener("storage",changed);
  },[]);
  function commit(items:Piece[],nextTitle=folio.title){
    try{
      if(snapshot.current!==localStorage.getItem(folioKey)){
        say("Hồ sơ đã thay đổi. Hãy tải lại trước khi lưu.");return false;
      }
      const value=parseFolio(JSON.stringify({items,title:nextTitle}));
      const raw=JSON.stringify(value);
      localStorage.setItem(folioKey,raw);
      snapshot.current=raw;set(value);say("Đã lưu hồ sơ trên máy.");return true;
    }catch(e){
      say(e instanceof DOMException?"Không đủ dung lượng hoặc chưa có quyền lưu. Hãy thử sản phẩm nhỏ hơn.":(e as Error).message);
      return false;
    }
  }
  function move(i:number,delta:number){
    const items=folio.items.slice();
    items.splice(i+delta,0,...items.splice(i,1));
    commit(items);
  }
  function begin(piece:Piece){
    edit(piece);say("");
  }
  function start(source?:Product){
    begin({id:crypto.randomUUID(),kind:source?.kind??"other",title:source?.title??"",files:source?.files??[],note:""});
  }
  return <div className="pf">
    <header><ClinicBip pose={folio.items.length?"badge":"hello"} signal={folio.items.length}/><div>
      <a href="/goc-hoc-tap/">← Góc học tập</a><h1>Hồ sơ sản phẩm</h1>
      <p>Chọn điều bạn tự hào và kể lại cách bạn làm.</p>
    </div></header>
    <div className="pf-bar">
      <input aria-label="Tên hồ sơ" value={title} maxLength={80} onChange={e=>rename(e.target.value)}/>
      <button disabled={!ready||!title.trim()||title===folio.title} onClick={()=>{if(commit(folio.items,title.trim()))rename(title.trim())}}>Lưu tên</button>
      <button className="pf-main" disabled={!ready||!!draft} onClick={()=>start()}>＋ Tự viết</button>
    </div>
    <details className="pf-shelf" open={!folio.items.length&&!draft} onToggle={e=>{if(e.currentTarget.open)refresh()}}>
      <summary>Chọn từ sản phẩm trên máy · {sources.length}</summary>
      <p>Hồ sơ giữ bản sao riêng. Sửa hoặc xóa bản gốc sẽ không thay đổi bản sao.</p>
      <div className="pf-source">{sources.map((s,i)=><button disabled={!ready||!!draft} key={i} onClick={()=>start(s)}>
        <small>{kinds[s.kind]} · {s.files.length} tệp</small>{s.title}
      </button>)}</div>
      <nav>{[["san-choi-python","Python"],["web-studio","Web"],["sql-studio","SQL"],["logic-studio","Logic"],["data-studio","Dữ liệu"]].map(([url,label])=><a key={url} href={"/"+url+"/"}>{label} ↗</a>)}</nav>
    </details>
    {draft&&<form onSubmit={e=>{
      e.preventDefault();
      const item={...draft,title:draft.title.trim(),note:draft.note.trim()};
      if(commit(existing?folio.items.map(p=>p.id===item.id?item:p):[...folio.items,item]))edit(undefined);
    }}>
      <h2>{existing?"Chỉnh sửa":"Thêm sản phẩm"} · {kinds[draft.kind]}</h2>
      <label>Tên sản phẩm<input autoFocus required maxLength={80} value={draft.title} onChange={e=>edit({...draft,title:e.target.value})}/></label>
      <label>Câu chuyện của bạn<textarea rows={4} maxLength={1200} placeholder="Mình đã giải quyết vấn đề gì? Phần nào khó nhất? Lần sau mình muốn cải thiện điều gì?" value={draft.note} onChange={e=>edit({...draft,note:e.target.value})}/></label>
      {draft.kind==="other"&&<label>Mã hoặc nội dung minh họa<textarea rows={5} maxLength={16000} value={draft.files[0]?.text??""} onChange={e=>edit({...draft,files:e.target.value?[{name:"minh-hoa.txt",text:e.target.value}]:[]})}/></label>}
      {draft.kind!=="other"&&<Files item={draft}/>}
      <div className="pf-bar"><button className="pf-main" disabled={!ready||!draft.title.trim()||(!draft.note.trim()&&!draft.files.length)}>Lưu sản phẩm</button>
        <button type="button" onClick={()=>edit(undefined)}>Hủy</button></div>
    </form>}
    <p role="status">{message}</p>
    {folio.items.length>0&&<>
      <h2>{folio.title} · {folio.items.length}</h2>
      <div className="pf-bar">
        <label><input type="checkbox" checked={include} onChange={e=>attach(e.target.checked)}/> Kèm mã và dữ liệu</label>
        <button disabled={!selected.length} onClick={()=>{go(0);dialog.current?.showModal()}}>Trình chiếu · {selected.length}</button>
        <button className="pf-main" disabled={!selected.length} onClick={()=>exportFolio(folio.title,selected)}>Xuất HTML</button>
      </div>
      <p>Chỉ sản phẩm được chọn mới xuất hiện khi trình chiếu hoặc xuất tệp. {include?"Kiểm tra kỹ tệp đính kèm và xóa thông tin riêng tư trước khi chia sẻ.":"Chỉ hiển thị tên, loại và mô tả. Mã nguồn và dữ liệu được ẩn."}</p>
      <div className="pf-grid">{folio.items.map((p,i)=><article key={p.id}>
        <label><input type="checkbox" checked={picked.includes(p.id)} onChange={e=>choose(e.target.checked?[...picked,p.id]:picked.filter(id=>id!==p.id))}/> Chọn trình bày</label>
        <Card item={p}/>
        <div className="pf-bar">
          <button disabled={!!draft} onClick={()=>begin(p)}>Sửa</button>
          <button aria-label={"Đưa lên "+p.title} disabled={!i} onClick={()=>move(i,-1)}>↑</button>
          <button aria-label={"Đưa xuống "+p.title} disabled={i===folio.items.length-1} onClick={()=>move(i,1)}>↓</button>
          <button disabled={!!draft} onClick={()=>{
            if(confirm("Xóa “"+p.title+"” khỏi hồ sơ? Bản gốc trong Studio được giữ lại.")&&commit(folio.items.filter(x=>x.id!==p.id)))choose(picked.filter(id=>id!==p.id));
          }}>Xóa</button>
        </div>
      </article>)}</div>
    </>}
    <p>Hồ sơ được lưu trên trình duyệt này. <a href="/goc-hoc-tap/#sao-luu">Sao lưu để chuyển máy →</a></p>
    <dialog ref={dialog} aria-label="Trình chiếu hồ sơ" onKeyDown={e=>{
      if(e.key==="ArrowRight"&&slide+1<selected.length)go(slide+1);
      if(e.key==="ArrowLeft"&&slide>0)go(slide-1);
    }}>
      <div className="pf-bar"><strong>{folio.title}</strong><button onClick={()=>dialog.current?.close()}>Đóng</button></div>
      {selected[slide]&&<article key={selected[slide].id} aria-live="polite"><Card item={selected[slide]}/></article>}
      <div className="pf-bar"><button disabled={slide===0} onClick={()=>go(slide-1)}>← Trước</button>
        <span>{slide+1}/{selected.length}</span><button disabled={slide+1>=selected.length} onClick={()=>go(slide+1)}>Tiếp →</button></div>
    </dialog>
  </div>
}
