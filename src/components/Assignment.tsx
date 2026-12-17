import QuizPicker from "./QuizPicker";
import {useEffect,useState,useRef} from "react";
import {decodePlan,encodePlan,type Plan,type ClassItem} from "../lib/classPlan";
import {quizBank} from "../lib/classQuiz";
import {assignmentId,aliasKey,classifySubmissions,readSubmissionFile,type Receipt,batchKey,parseBatches,submission,type Batch,type Submission} from "../lib/classResults";
import ClassReports from "./ClassReports";
import "./assignment.css";
import "./assignment-preview.css";

type Props={plan:Plan,items:Map<string,ClassItem>};
const questionsFor=(plan:Plan)=>(plan.quiz??[]).map(id=>quizBank.find(q=>q.id===id)!);
const read=()=>parseBatches(localStorage.getItem(batchKey)??"[]");
type ImportIssues=ReturnType<typeof classifySubmissions>["issues"];

export function Assignment({plan,items}:Props){
  const hash=encodePlan(plan);
  const questions=questionsFor(plan);
  const [alias,name]=useState("");
  const [done,mark]=useState(plan.steps.map(()=>false));
  const [answers,pick]=useState(questions.map(()=>-1));
  const [result,finish]=useState("");
  const [message,say]=useState("");
  function submit(){
    try{
      const entry=submission({alias:alias.trim(),answers,done,assignment:assignmentId(hash)},hash);
      finish(JSON.stringify(entry));say("");
    }catch{say("Dùng mã 1–32 ký tự bắt đầu bằng chữ hoặc số. Chỉ thêm dấu cách, chấm, gạch ngang hoặc gạch dưới.")}
  }
  function download(){
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([result],{type:"application/json"}));
    a.download="bai-nop-"+alias.trim().replace(/ /g,"-")+".json";
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  return <section className="assign pupil">
    <h2>Phiếu cuối tiết</h2>
    <small>{assignmentId(hash)} · {answers.filter(a=>a>=0).length}/{questions.length} câu đã chọn</small>
    {!result?<><p>Dùng mã do giáo viên quy ước, ví dụ HS07. Không cần họ tên.</p>
      <label>Mã học sinh<input maxLength={32} autoComplete="off" value={alias} onChange={e=>name(e.target.value)}/></label>
      <h3>Hoạt động đã làm</h3>
      {plan.steps.map(({id},i)=><label key={id} className="as-option"><input type="checkbox" checked={done[i]} onChange={()=>mark(done.map((v,j)=>i===j?!v:v))}/>{items.get(id)?.title}</label>)}
      {questions.map((q,i)=><fieldset key={q.id}>
        <legend>{i+1}. {q.prompt}</legend>
        {q.options.map((text,j)=><label className="as-option" key={j}><input type="radio" name={q.id} checked={answers[i]===j} onChange={()=>pick(answers.map((v,k)=>i===k?j:v))}/>{text}</label>)}
      </fieldset>)}
      <p>Giữ trang này mở đến khi tải bài nộp. Câu trả lời chưa gửi sẽ mất nếu tải lại trang.</p>
      <button className="as-main" disabled={!alias.trim()||answers.includes(-1)} onClick={submit}>Chấm và tạo bài nộp</button>
    </>:<>
      <h3>Đúng {questions.filter((q,i)=>q.answer===answers[i]).length}/{questions.length} câu</h3>
      <div className="as-preview">
        <strong>Dữ liệu trong bài nộp</strong>
        <p>{alias.trim()} · {assignmentId(hash)}</p>
        <p>Hoạt động đã làm · {done.flatMap((yes,i)=>yes?[items.get(plan.steps[i].id)?.title]:[]).join(", ")||"Chưa đánh dấu"}</p>
        <p>Lựa chọn · {answers.map((v,i)=>(i+1)+"ABCD"[v]).join(" · ")}</p>
        <small>Kết quả tự báo cáo, không xác thực danh tính.</small>
      </div>
      <p>Tải tệp hoặc sao chép mã rồi chuyển cho giáo viên. Bài chưa được gửi tự động.</p>
      <div className="as-row"><button className="as-main" onClick={download}>Tải bài nộp</button>
        <button onClick={async()=>{try{await navigator.clipboard.writeText(result);say("Đã sao chép mã bài nộp.")}catch{say("Hãy chọn và sao chép mã bên dưới.")}}}>Chép mã bài nộp</button></div>
      <textarea aria-label="Mã bài nộp" readOnly value={result} onFocus={e=>e.target.select()}/>
      {questions.map((q,i)=><details key={q.id}><summary>{answers[i]===q.answer?"✓ Đúng":"Cần ôn"} · {q.prompt}</summary>
        <p>Bạn chọn {q.options[answers[i]]}</p><strong>Đáp án · {q.options[q.answer]}</strong><p>{q.why}</p></details>)}
      {questions.some((q,i)=>q.answer!==answers[i])&&<button className="as-main" onClick={()=>{
        finish("");say("Đã giữ các câu đúng. Chọn lại những câu cần ôn.");
        pick(questions.map((q,i)=>q.answer===answers[i]?answers[i]:-1));
        requestAnimationFrame(()=>document.querySelector<HTMLInputElement>(".pupil fieldset:not(:has(:checked)) input")?.focus());
      }}>Luyện lại câu sai</button>}
      <button onClick={()=>{finish("");say("");name("");mark(done.map(()=>false));pick(answers.map(()=>-1))}}>Làm lượt mới</button>
    </>}
    <p role="status">{message}</p>
  </section>
}

export function TeacherDesk({plan,set,items}:Props&{set:(p:Plan)=>void}){
  const [issues,showIssues]=useState<ImportIssues>([]);
  const [retry,retain]=useState<Receipt[]>([]);
  const [drag,highlight]=useState(false);
  const generation=useRef(0);
  const [batches,list]=useState<Batch[]>([]);
  const [message,say]=useState("");
  const [text,paste]=useState("");
  const [busy,wait]=useState(false);
  const hash=encodePlan(plan),questions=questionsFor(plan);
  const ids=plan.quiz??[];
  const batch=batches.find(b=>b.plan===hash);
  const entries=batch?.entries??[];
  const enabled=!!(ids.length&&plan.steps.length);
  const [fileError,setFileError]=useState("");
  async function openFile(file:File){
    setFileError("");
    try{
      if(file.size>8192)throw Error();
      const packet=JSON.parse(await file.text());
      if(packet?.format!=="vt-assignment-1"||typeof packet.plan!=="string")throw Error();
      const parsed=decodePlan(packet.plan,items);
      if(!parsed?.steps.length||!parsed.quiz?.length||encodePlan(parsed)!==packet.plan)throw Error();
      location.hash=encodePlan(parsed);
    }catch{setFileError("Tệp giao bài không hợp lệ. Hãy chọn tệp JSON do giáo viên xuất từ Vườn Tin Học.")}
  }
  function exportFile(){
    if(!commit(rows=>rows,()=>"Đã lưu đợt giao trên máy."))return;
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([JSON.stringify({format:"vt-assignment-1",plan:hash})],{type:"application/json"}));
    a.download=assignmentId(hash)+".json";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  }
  useEffect(()=>{
    function sync(){try{list(read())}catch{say("Không đọc được kho kết quả. Hãy kiểm tra bộ nhớ trình duyệt.")}}
    sync();window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[]);
  useEffect(()=>{
    say("");paste("");showIssues([]);retain([]);wait(false);highlight(false);
    return ()=>{generation.current++};
  },[hash]);
  function commit(update:(all:Submission[])=>Submission[]|null|undefined,success:()=>string){
    try{
      const all=read();
      const updated=update(all.find(b=>b.plan===hash)?.entries??[]);
      if(updated===undefined){list(all);say(success());return true}
      const remaining=all.filter(b=>b.plan!==hash);
      const next=updated?[{plan:hash,entries:updated},...remaining]:remaining;
      const raw=JSON.stringify(next);
      parseBatches(raw);
      localStorage.setItem(batchKey,raw);list(next);say(success());return true;
    }catch{say("Chưa lưu được kết quả. Hãy kiểm tra dung lượng và quyền lưu trên máy.");return false}
  }
  function receive(input:Receipt[],fromPaste=false){
    if(!input.length)return;
    if(input.length>200){say("Chọn tối đa 200 bài mỗi lần.");return}
    let skipped:ImportIssues=[],summary="";
    const ok=commit(current=>{
      const report=classifySubmissions(hash,current,input);
      skipped=report.issues;summary=report.summary;
      return report.added.length?[...current,...report.added]:undefined;
    },()=>summary);
    if(ok){
      showIssues(skipped);retain([]);
      if(fromPaste)paste(skipped.map(i=>i.source.raw).join("\n"));
    }else{retain(input);showIssues([])}
  }
  async function filesIn(files:File[]){
    if(!files.length||busy)return;
    if(files.length>200){say("Chọn tối đa 200 tệp mỗi lần.");return}
    const request=generation.current;
    wait(true);
    try{
      const input=await Promise.all(files.map(readSubmissionFile));
      if(request===generation.current)receive(input);
    }finally{if(request===generation.current)wait(false)}
  }
  function replace(item:Submission){
    if(!confirm("Thay bài của "+item.alias+" bằng bài mới trong đợt này?"))return;
    const key=aliasKey(item.alias);
    if(commit(current=>[...current.filter(r=>aliasKey(r.alias)!==key),item],()=>"Đã thay bài của "+item.alias+".")){
      showIssues(issues.filter(issue=>issue.replacement!==item));
    }
  }
  function toggle(id:string){
    set({...plan,quiz:ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]});
  }
  return <section className="assign" id="giao-bai">
    <h2>Giao bài và nhận kết quả</h2>
    <div className="as-preview">
      <label>Mở tệp giao bài<input aria-label="Mở tệp giao bài" type="file" accept=".json,application/json" onChange={e=>{
        const file=e.currentTarget.files?.[0];e.currentTarget.value="";
        if(file)void openFile(file);
      }}/></label>
      <small>Khi mất mạng, dùng tệp JSON trên máy đã tải sẵn học liệu.</small>
      {fileError&&<p role="alert">{fileError}</p>}
    </div>
    <p>Đặt tên riêng cho từng lớp và buổi học. Thêm ít nhất một hoạt động ở trên, chọn tối đa 10 câu rồi chia sẻ QR. Đổi tên, thời lượng, hoạt động hoặc câu hỏi sẽ đổi mã đợt.</p>
    <p>Để học ngoại tuyến, mở Vườn Tin Học trên từng máy khi còn mạng và <a href="/ngoai-tuyen/">tải trước học liệu cần dùng</a>.</p>
    {batches.length>0&&<select aria-label="Mở đợt đã lưu" value="" onChange={e=>{
      const chosen=decodePlan(batches[+e.target.value].plan,items);
      if(!chosen){say("Học liệu trong đợt này không còn trong danh mục.");return}
      if(!plan.steps.length||batch||confirm("Thay bản nháp hiện tại bằng đợt đã lưu?"))set(chosen);
    }}>
      <option value="" disabled>Mở đợt đã lưu · {batches.length}</option>
      {batches.map((b,i)=><option key={b.plan} value={i}>{new URLSearchParams(b.plan.slice(4)).get("ten")||"Tiết học"} · {b.entries.length} bài · {assignmentId(b.plan)}</option>)}
    </select>}
    <div className="as-columns">
      <QuizPicker plan={plan} set={set}/>
      <div><h3>Phiếu cuối tiết · {ids.length}/10</h3>
        {questions.map((q,i)=><details key={q.id}><summary>{i+1}. {q.prompt}</summary>
          <p>{q.options[q.answer]} · {q.why}</p><button onClick={()=>toggle(q.id)}>Bỏ câu {i+1}</button></details>)}
        {enabled?<><div className="as-preview">
          <strong>Học sinh sẽ nhận</strong>
          <p>{plan.title||"Tiết học"} · {questions.length} câu hỏi</p>
          <ol>{plan.steps.map(s=><li key={s.id}>{items.get(s.id)?.title} · {s.minutes} phút</li>)}</ol>
          <small>QR và tệp chỉ chứa tên tiết, mã hoạt động, thời lượng và mã câu hỏi. Giữ tên tiết chung cho cả lớp.</small>
          <p>Mã đợt · {assignmentId(hash)}</p>
        </div>
          <button className="as-main" onClick={()=>{
            if(commit(rows=>rows,()=>"Đã lưu đợt giao trên máy.")){
              window.dispatchEvent(new CustomEvent("vt-class-share",{detail:{open:true,url:location.origin+location.pathname+hash}}));
            }
          }}>Lưu đợt và chia sẻ QR</button>
          <button onClick={exportFile}>Tải tệp giao bài</button></>:<p>Chọn hoạt động và câu hỏi để mở phần nhận bài.</p>}
      </div>
    </div>
    {enabled&&<>
      <h3>Nhận bài của lớp</h3>
      <p>Mỗi mã học sinh chỉ tính một lần. Bạn có thể xem bài trùng trước khi quyết định thay thế.</p>
      <div className="as-drop" data-hover={drag}
        onDragOver={e=>{e.preventDefault();highlight(true)}}
        onDragLeave={()=>highlight(false)}
        onDrop={e=>{e.preventDefault();highlight(false);void filesIn(Array.from(e.dataTransfer.files))}}>
        <label>Kéo thả hoặc chọn tối đa 200 tệp JSON · 4 KB mỗi tệp
          <input type="file" multiple accept=".json,application/json" aria-label="Nhập tệp bài nộp" disabled={busy} onChange={e=>{
            void filesIn(Array.from(e.target.files??[]));e.target.value="";
          }}/>
        </label>
        {busy&&<small role="status">Đang đọc bài nộp…</small>}
      </div>
      <textarea aria-label="Dán mã bài nộp" placeholder="Mỗi dòng một mã bài nộp…" maxLength={200000} value={text} onChange={e=>paste(e.target.value)}/>
      <button disabled={!text.trim()||busy} onClick={()=>receive(text.split(/\r?\n/).map((raw,i)=>({raw,label:"Dòng "+(i+1)})).filter(s=>s.raw.trim()),true)}>Nhận mã bài nộp</button>
      <p>Điểm được tính lại từ câu trả lời. Bài nộp ngoại tuyến không xác thực danh tính, phù hợp để theo dõi luyện tập.</p>
    </>}
    <p role="status">{message}</p>
    {retry.length>0&&<button disabled={busy} onClick={()=>receive(retry)}>Thử lưu lại {retry.length} bài</button>}
    {issues.length>0&&<details className="as-issues" open>
      <summary>Chưa nhận {issues.length} bài</summary>
      <ul>{issues.map(({source,reason,replacement},i)=><li key={i}>
        <span>{source.label} · {reason}</span>
        {replacement&&<details><summary>Xem bài mới</summary>
          <p>{replacement.answers.map((a,j)=>(j+1)+". "+"ABCD"[a]).join(" · ")}</p>
          <button disabled={busy} onClick={()=>replace(replacement)}>Thay bài của {replacement.alias}</button>
        </details>}
      </li>)}</ul>
    </details>}
    {enabled&&<ClassReports questions={questions} entries={entries} title={plan.title} onRemove={alias=>commit(rows=>rows.filter(r=>r.alias!==alias),()=>"Đã xóa bài nộp.")}/>}
    {batch&&<button onClick={()=>{if(confirm("Xóa đợt đã lưu và toàn bộ kết quả của đợt này?")&&commit(()=>null,()=>"Đã xóa đợt. Bản nháp vẫn còn.")){generation.current++;wait(false);showIssues([]);retain([]);paste("")}}}>Xóa đợt đã lưu</button>}
  </section>
}
