import StudioPath from "./StudioPath";
import {useEffect,useRef,useState} from "react";
import {databases} from "../lib/sqlSamples";
import {isBookPosition} from "../lib/bookPosition";
import {libraryLesson} from "../lib/sqlLessons";
import {parseQueries,listQueries,removeQuery,saveQuery,type SavedQuery} from "../lib/sqlSaved";
import type {Grid,Result,Table} from "../workers/sqlStudio.worker";
import ClinicBip from "./ClinicBip";
import "./sql-studio.css";

function DataGrid({grid,label,follow,fields}:{grid:Grid,label:string,fields?:Table["fields"],follow?:(target:string,column:string,value:string|number)=>void}){
  return <div className="sql-scroll" tabIndex={0} role="region" aria-label={label}>
    <table><caption>{label} · {grid.values.length} dòng{grid.limited&&" · Đã rút gọn"}</caption>
      <thead><tr>{grid.columns.map((c,i)=><th scope="col" key={i}>{c}</th>)}</tr></thead>
      <tbody>{grid.values.map((r,i)=><tr key={i}>{r.map((v,j)=>{
        const field=fields?.[j];
        return <td key={j}>{v===null?<em>NULL</em>:field?.target&&field.column&&follow?
          <button className="sql-fk" title={"Tra "+field.reference} onClick={()=>follow(field.target!,field.column!,v)}>{v} ↗</button>:v}</td>
      })}</tr>)}</tbody>
    </table>
  </div>
}
const initial=(db:number)=>"SELECT * FROM "+databases[db].tables[0]+";";
function hint(error:string){
  if(error.includes("no such column"))return "Đối chiếu tên cột với lược đồ. Đặt giá trị văn bản trong dấu nháy đơn.";
  if(error.includes("no such table"))return "Kiểm tra tên bảng trong bộ dữ liệu đang chọn.";
  if(error.includes("ambiguous"))return "Thêm tên bảng trước tên cột, ví dụ bang.cot.";
  if(error.includes("constraint"))return "Kiểm tra khóa và điều kiện ràng buộc của bảng.";
  return "Kiểm tra dấu phẩy, ngoặc và thứ tự các mệnh đề.";
}
type Example={slug:string;title:string;sql:string;task?:string};
function sourceLink(slug:string){
  const source=slug.startsWith("phieu/")?"/cheatsheet/"+slug.slice(6)+"/":"/bai-hoc/"+slug+"/";
  const sgk=new URLSearchParams(location.search).get("sgk");
  return source+(sgk&&isBookPosition("#"+sgk)?"?sgk="+encodeURIComponent(sgk):"")+"#thuc-hanh";
}
export default function SqlStudio({examples}:{examples:Example[]}){
  const [librarySource,setLibrarySource]=useState("");
  const [example,setExample]=useState<Example>();
  const [db,setDb]=useState(0),[index,pick]=useState(0),[table,inspect]=useState("");
  const [code,write]=useState(initial(0)),[busy,working]=useState(false);
  const [result,show]=useState<Result>({tables:[],grids:[]});
  const [message,say]=useState(""),[name,rename]=useState("");
  const [saved,list]=useState<SavedQuery[]>([]);
  const [dirty,mark]=useState(false);
  const worker=useRef<Worker|null>(null),timer=useRef<number|undefined>(undefined);
  const editor=useRef<HTMLTextAreaElement>(null);
  const dataPanel=useRef<HTMLDetailsElement>(null);
  const [linked,link]=useState<{name:string,grid:Grid}>();
  function follow(target:string,column:string,value:string|number){
    const data=result.tables.find(t=>t.name===target)?.data;
    if(!data)return;
    const index=data.columns.indexOf(column);
    link({name:target+" · "+column+" = "+value,grid:{...data,values:data.values.filter(r=>r[index]===value)}});
  }
  const sample=databases[db],task=sample?.tasks[index];
  const active=result.tables.find(t=>t.name===table)??result.tables[0];
  function dispose(){
    window.clearTimeout(timer.current);worker.current?.terminate();worker.current=null;
  }
  function run(sql=code,id=db,answer?:string){
    dispose();working(true);link(undefined);
    show(r=>({...r,error:undefined,grids:[],passed:undefined,expected:undefined}));
    function fail(error:string){
      dispose();working(false);show(r=>({...r,error}));
    }
    try{
      const w=new Worker(new URL("../workers/sqlStudio.worker.ts",import.meta.url),{type:"module"});
      worker.current=w;
      timer.current=window.setTimeout(()=>fail("Quá 8 giây. Hãy giảm số dòng hoặc kiểm tra điều kiện lặp."),8000);
      w.onmessage=({data}:{data:Result})=>{
        if(worker.current!==w)return;
        if(data.error){fail(data.error);return}
        dispose();working(false);show(data);
      };
      w.onerror=()=>{if(worker.current===w)fail("Chưa tải được SQLite. Hãy cập nhật ứng dụng.")};
      w.postMessage({sql,setup:databases[id]?.setup??"",answer});
    }catch{fail("Trình duyệt chưa mở được SQLite.")}
  }
  function refresh(){try{list(listQueries())}catch(e){say(String(e))}}
  useEffect(()=>{
    refresh();
    const slug=location.hash.slice(1);
    const found=examples.find(item=>item.slug===slug);
    if(found&&(slug===libraryLesson||slug==="phieu/"+libraryLesson)){
      setLibrarySource(slug);openLibrary();
    }else if(found)openExample(found);
    else run();
    window.addEventListener("storage",refresh);
    return ()=>{dispose();window.removeEventListener("storage",refresh)};
  },[]);
  useEffect(()=>{
    if(!dirty)return;
    const guard=(e:BeforeUnloadEvent)=>e.preventDefault();
    window.addEventListener("beforeunload",guard);
    return ()=>window.removeEventListener("beforeunload",guard);
  },[dirty]);
  function openExample(item:Example,autoRun=true){
    setExample(item);setDb(-1);pick(0);inspect("");write(item.sql);rename("");mark(false);say("");
    show({tables:[],grids:[]});run(autoRun?item.sql:"",-1);
  }
  function openLibrary(){
    const sql=examples.find(item=>item.slug===libraryLesson)!.sql;
    setDb(1);pick(databases[1].tasks.length-1);inspect("sach");write(sql);mark(false);say("");rename("");
    run(sql,1);
  }
  const [undo,setUndo]=useState<()=>void>();
  const filePicker=useRef<HTMLInputElement>(null);
  function preview(title:string,next:string){
    const excerpt=(text:string)=>text.length>200?text.slice(0,200)+"…":text||"(trống)";
    if(!confirm("Đang viết · "+(sample?.name??example?.title)+"\n"+excerpt(code)+"\n\nThay bằng · "+title+"\n"+excerpt(next)+"\n\nBạn có thể hoàn tác lần thay này."))return false;
    setUndo(()=>()=>{
      dispose();working(false);setDb(db);pick(index);inspect(table);setExample(example);
      write(code);rename(name);mark(dirty);show(result);link(linked);setUndo(undefined);
      say("Đã khôi phục câu SQL trước đó.");editor.current?.focus();
    });
    return true;
  }
  function snapshot():SavedQuery{
    return {id:crypto.randomUUID(),name:name.trim()||(example?.title??task.title).slice(0,60),db:example?"lesson":db,sql:code};
  }
  function download(){
    const url=URL.createObjectURL(new Blob([JSON.stringify([snapshot()])],{type:"application/json"}));
    const a=document.createElement("a");a.href=url;a.download="truy-van.vt.json";a.click();
    window.setTimeout(()=>URL.revokeObjectURL(url),10000);
  }
  function replace(id:SavedQuery["db"],query?:SavedQuery){
    const next=query?.sql??(id==="lesson"?"":id===-1?example?.sql:
      db===1&&id===1&&librarySource?examples.find(e=>e.slug===libraryLesson)?.sql:initial(id));
    const title=id==="lesson"||id===-1?"Ví dụ bài học":databases[id].name;
    if(next===undefined||!preview(title+(query?" · "+query.name:""),next))return;
    if(id==="lesson"&&query)return openExample({title:query.name,sql:query.sql,slug:""},false);
    if(id==="lesson")return;
    if(id===-1&&example)return openExample(example,!!example.slug);
    if(!query&&db===1&&id===1&&librarySource)return openLibrary();
    setExample(undefined);
    setDb(id);pick(0);inspect(databases[id].tables[0]);show({tables:[],grids:[]});
    write(query?.sql??initial(id));rename(query?.name??"");mark(false);say("");
    run(query?"":initial(id),id);
  }
  function change(text:string){
    dispose();working(false);write(text);mark(true);say("");
    show(r=>({tables:r.tables,grids:[]}));
  }
  function save(){
    try{
      saveQuery(snapshot());
      refresh();say("Đã lưu một bản trên máy.");mark(false);
    }catch(e){say(String(e))}
  }
  return <div className="sql">
    <header><ClinicBip pose={busy?"run":result.error?"debug":result.passed?"correct":dirty?"type":result.grids.length?"review":"curious"}/>
      <div><small>SQLite · Thực hành tại máy</small><h1>SQL Studio</h1></div>
      <select aria-label="Bộ dữ liệu" value={db} onChange={e=>replace(+e.target.value)}>
        {example&&<option value="-1">Ví dụ bài học</option>}
        {databases.map((d,i)=><option key={i} value={i}>{d.name}</option>)}
      </select>
    </header>
    <StudioPath kind="sql"/>
    <div className="sql-schema">{result.tables.map(t=><button key={t.name} aria-pressed={active===t} onClick={()=>{
      inspect(t.name);link(undefined);if(dataPanel.current)dataPanel.current.open=true;
    }}>
      <strong>{t.name}</strong>
      {t.fields.map(f=><span key={f.name}><code>{f.key?"◆ ":""}{f.name}</code><small>{f.reference?"→ "+f.reference:f.type}</small></span>)}
    </button>)}</div>
    <details className="sql-data" ref={dataPanel}><summary>Xem dữ liệu · {active?.name??"Bảng"} · ◆ Khóa chính · → Khóa ngoại</summary>
      {active&&<div className="sql-query-seed">
        <code>SELECT * FROM "{active.name.replaceAll('"','""')}" LIMIT 10;</code>
        <button disabled={busy} onClick={()=>{
          const query='SELECT * FROM "'+active.name.replaceAll('"','""')+'" LIMIT 10;';
          if(code===query||preview(active.name,query)){change(query);editor.current?.focus()}
        }}>Đưa vào trình soạn</button>
      </div>}
      {active&&<div className="sql-pair">
        <DataGrid key={active.name} grid={active.data} label={active.name} fields={active.fields} follow={follow}/>
        {active.fields.some(f=>f.target)&&<div aria-live="polite">
          {linked?<DataGrid grid={linked.grid} label={linked.name}/>:<p>Chọn một giá trị có dấu ↗ để tìm dòng tương ứng trong bảng liên kết.</p>}
        </div>}
      </div>}
    </details>
    <div className="sql-body">
      <section>
        {example?<><h2>{example.title}</h2>
          {example.slug&&<a href={sourceLink(example.slug)}>← Xem lại học liệu</a>}
          <p>{example.task??"Đổi dữ liệu hoặc câu lệnh rồi chạy lại để so sánh."}</p>
        </>:<>
        {librarySource&&db===1&&<a href={sourceLink(librarySource)}>← Xem lại học liệu</a>}
        <select aria-label="Bài thực hành" value={index} onChange={e=>{
          pick(+e.target.value);rename("");show(r=>({...r,passed:undefined,expected:undefined}));
        }} disabled={busy}>{sample.tasks.map((t,i)=><option key={i} value={i}>{i+1}. {t.title}</option>)}</select>
        <p>{task.prompt}</p>
        <details key={db+"-"+index}><summary>Gợi ý của Bíp</summary><p>{task.hint}</p>
          <button onClick={()=>{if(preview(task.title,task.sql)){change(task.sql);editor.current?.focus()}}}>Dùng câu mẫu</button>
        </details></>}
        <textarea ref={editor} aria-label="Câu lệnh SQL" spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={7} maxLength={12000}
          value={code} onChange={e=>change(e.target.value)} onKeyDown={e=>{
            if(e.key==="Enter"&&(e.ctrlKey||e.metaKey)&&code.trim()){e.preventDefault();run()}
          }}/>
        <div className="sql-actions">
          {busy?<button onClick={()=>{dispose();working(false)}}>Dừng</button>:<>
            <button className="sql-run" disabled={!code.trim()} onClick={()=>run()}>▶ Chạy SQL</button>
            {!example&&<button disabled={!code.trim()} onClick={()=>run(code,db,task.sql)}>Kiểm tra bài</button>}
          </>}
          <button onClick={()=>replace(db)}>Đặt lại</button>
          {undo&&<button className="sql-undo" onClick={()=>{
            if(!dirty||confirm("Quay lại bản trước và bỏ chỉnh sửa hiện tại?"))undo();
          }}>↶ Hoàn tác thay mẫu</button>}
        </div>
        <p><small>Mỗi lượt bắt đầu từ dữ liệu mẫu. Viết nhiều lệnh cách nhau bằng dấu chấm phẩy để xem thay đổi. Ctrl + Enter để chạy.</small></p>
      </section>
      <section aria-label="Kết quả SQL">
        <h2>Kết quả</h2>
        <div role="status">{busy?"Đang chạy…":result.error?<><p>{result.error}</p><p>{hint(result.error)}</p></>:result.passed===true?"✓ Khớp kết quả mẫu":result.passed===false?"Chưa khớp. So sánh giá trị và thứ tự dòng, cột ở bảng cuối.":!result.grids.length?"Chạy SELECT để xem kết quả.":""}</div>
        {result.grids.map((grid,i)=><DataGrid key={i} grid={grid} label={"Bảng "+(i+1)}/>)}
        {result.passed===false&&result.expected&&<DataGrid grid={result.expected} label="Kết quả cần đạt"/>}
      </section>
    </div>
    <section>
      <div className="sql-actions"><input aria-label="Tên truy vấn" placeholder={example?.title??task.title} maxLength={60} value={name} onChange={e=>rename(e.target.value)}/>
        <button onClick={save} disabled={!code.trim()}>Lưu truy vấn</button><span role="status">{message}</span></div>
      <div className="sql-actions sql-files">
        <button disabled={!code.trim()} onClick={download}>Xuất truy vấn</button>
        <button onClick={()=>filePicker.current?.click()}>Mở tệp truy vấn</button>
        <input ref={filePicker} hidden type="file" accept=".json" aria-label="Tệp truy vấn" onChange={async e=>{
          const file=e.target.files?.[0];e.target.value="";
          if(!file)return;
          if(file.size>100000)return say("Tệp vượt quá 100 KB.");
          try{
            const items=parseQueries(await file.text());
            if(items.length!==1)return say("Chọn tệp chứa một truy vấn.");
            if(editor.current?.value!==code)return say("Câu SQL vừa thay đổi. Hãy mở lại tệp.");
            replace(items[0].db,items[0]);
          }catch{say("Không đọc được tệp. Chọn tệp JSON xuất từ SQL Studio.")}
        }}/>
      </div>
      {!!saved.length&&<details><summary>Truy vấn trên máy · {saved.length}</summary>
        {saved.map(q=><div className="sql-actions" key={q.id}><button onClick={()=>replace(q.db,q)}>{q.name} · {q.db==="lesson"?"Ví dụ bài học":databases[q.db].name}</button>
          <button onClick={()=>{if(confirm("Xóa truy vấn “"+q.name+"”?"))try{removeQuery(q.id);refresh();say("")}catch(e){say(String(e))}}}>Xóa</button></div>)}
      </details>}
      <p><a href="/ho-so/">Giới thiệu truy vấn đã lưu trong Hồ sơ sản phẩm →</a></p>
    </section>
  </div>
}
