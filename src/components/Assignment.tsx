import {useEffect,useState} from "react";
import {decodePlan,encodePlan,type Plan,type ClassItem} from "../lib/classPlan";
import {quizBank} from "../lib/classQuiz";
import {assignmentId,aliasKey,batchKey,parseBatches,submission,type Batch,type Submission} from "../lib/classResults";
import ClassReports from "./ClassReports";
import "./assignment.css";

type Props={plan:Plan,items:Map<string,ClassItem>};
const questionsFor=(plan:Plan)=>(plan.quiz??[]).map(id=>quizBank.find(q=>q.id===id)!);
const read=()=>parseBatches(localStorage.getItem(batchKey)??"[]");
const topics=[...new Set(quizBank.map(q=>q.topic))];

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
      <p>Tải tệp hoặc sao chép mã rồi chuyển cho giáo viên. Bài chưa được gửi tự động.</p>
      <div className="as-row"><button className="as-main" onClick={download}>Tải bài nộp</button>
        <button onClick={async()=>{try{await navigator.clipboard.writeText(result);say("Đã sao chép mã bài nộp.")}catch{say("Hãy chọn và sao chép mã bên dưới.")}}}>Chép mã bài nộp</button></div>
      <textarea aria-label="Mã bài nộp" readOnly value={result} onFocus={e=>e.target.select()}/>
      {questions.map((q,i)=><details key={q.id}><summary>{answers[i]===q.answer?"✓ Đúng":"Cần ôn"} · {q.prompt}</summary>
        <p>Bạn chọn {q.options[answers[i]]}</p><strong>Đáp án · {q.options[q.answer]}</strong><p>{q.why}</p></details>)}
      <button onClick={()=>{finish("");say("");name("");mark(done.map(()=>false));pick(answers.map(()=>-1))}}>Làm lượt mới</button>
    </>}
    <p role="status">{message}</p>
  </section>
}

export function TeacherDesk({plan,set,items}:Props&{set:(p:Plan)=>void}){
  const [topic,filter]=useState(topics[0]);
  const [batches,list]=useState<Batch[]>([]);
  const [message,say]=useState("");
  const [text,paste]=useState("");
  const [busy,wait]=useState(false);
  const hash=encodePlan(plan),questions=questionsFor(plan);
  const ids=plan.quiz??[];
  const batch=batches.find(b=>b.plan===hash);
  const entries=batch?.entries??[];
  const enabled=!!(ids.length&&plan.steps.length);
  useEffect(()=>{
    function sync(){try{list(read())}catch{say("Không đọc được kho kết quả. Hãy kiểm tra bộ nhớ trình duyệt.")}}
    sync();window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[]);
  useEffect(()=>{say("");paste("")},[hash]);
  function commit(update:(all:Submission[])=>Submission[]|null,success:()=>string){
    try{
      const all=read();
      const updated=update(all.find(b=>b.plan===hash)?.entries??[]);
      const remaining=all.filter(b=>b.plan!==hash);
      const next=updated?[{plan:hash,entries:updated},...remaining]:remaining;
      const raw=JSON.stringify(next);
      parseBatches(raw);
      localStorage.setItem(batchKey,raw);list(next);say(success());return true;
    }catch{say("Chưa lưu được kết quả. Hãy kiểm tra dung lượng và quyền lưu trên máy.");return false}
  }
  function receive(raw:string[]){
    let added=0,duplicate=0,invalid=0,wrong=0;
    const ok=commit(current=>{
      const rows=[...current],seen=new Set(rows.map(r=>aliasKey(r.alias)));
      for(const line of raw){
        try{
          const value=JSON.parse(line);
          if(typeof value?.assignment==="string"&&value.assignment!==assignmentId(hash)){wrong++;continue}
          const item=submission(value,hash),id=aliasKey(item.alias);
          if(seen.has(id)){duplicate++;continue}
          rows.push(item);seen.add(id);added++;
        }catch{invalid++}
      }
      return rows;
    },()=>`Đã nhận ${added} · Trùng mã ${duplicate} · Khác đợt ${wrong} · Không hợp lệ ${invalid}`);
    if(ok&&added&&!invalid&&!wrong)paste("");
  }
  function toggle(id:string){
    set({...plan,quiz:ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]});
  }
  return <section className="assign" id="giao-bai">
    <h2>Giao bài và nhận kết quả</h2>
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
      <div><h3>Ngân hàng · {quizBank.length} câu</h3>
        <select aria-label="Chủ đề phiếu" value={topic} onChange={e=>filter(e.target.value)}>{topics.map(t=><option key={t}>{t}</option>)}</select>
        {quizBank.filter(q=>q.topic===topic).map(q=><button className="as-question" key={q.id} aria-pressed={ids.includes(q.id)}
          disabled={!ids.includes(q.id)&&ids.length>=10} onClick={()=>toggle(q.id)}>{ids.includes(q.id)?"✓ ":"＋ "}{q.prompt}</button>)}
      </div>
      <div><h3>Phiếu cuối tiết · {ids.length}/10</h3>
        {questions.map((q,i)=><details key={q.id}><summary>{i+1}. {q.prompt}</summary>
          <p>{q.options[q.answer]} · {q.why}</p><button onClick={()=>toggle(q.id)}>Bỏ câu {i+1}</button></details>)}
        {enabled?<><p>Mã đợt · {assignmentId(hash)}</p>
          <button className="as-main" onClick={()=>{
            if(commit(rows=>rows,()=>"Đã lưu đợt giao trên máy.")){
              window.dispatchEvent(new CustomEvent("vt-class-share",{detail:{open:true,url:location.origin+location.pathname+hash}}));
            }
          }}>Lưu đợt và chia sẻ QR</button></>:<p>Chọn hoạt động và câu hỏi để mở phần nhận bài.</p>}
      </div>
    </div>
    {enabled&&<>
      <h3>Nhận bài của lớp</h3>
      <p>Chọn nhiều tệp JSON hoặc dán mỗi mã một dòng. Mỗi mã học sinh chỉ tính một lần. Muốn nhận bài thay thế, hãy xóa bài cũ trước.</p>
      <input type="file" multiple accept=".json,application/json" aria-label="Nhập tệp bài nộp" disabled={busy} onChange={async e=>{
        const files=Array.from(e.target.files??[]);e.target.value="";
        if(!files.length)return;
        if(files.length>200){say("Chọn tối đa 200 tệp mỗi lần.");return}
        wait(true);
        try{receive(await Promise.all(files.map(f=>f.size<=4096?f.text().catch(()=>""):"")))}
        finally{wait(false)}
      }}/>
      <textarea aria-label="Dán mã bài nộp" placeholder="Mỗi dòng một mã bài nộp…" maxLength={200000} value={text} onChange={e=>paste(e.target.value)}/>
      <button disabled={!text.trim()||busy} onClick={()=>receive(text.trim().split(/\r?\n/).filter(s=>s.trim()))}>Nhận mã bài nộp</button>
      <p>Điểm được tính lại từ câu trả lời. Bài nộp ngoại tuyến không xác thực danh tính, phù hợp để theo dõi luyện tập.</p>
    </>}
    <p role="status">{message}</p>
    {enabled&&<ClassReports questions={questions} entries={entries} title={plan.title} onRemove={alias=>commit(rows=>rows.filter(r=>r.alias!==alias),()=>"Đã xóa bài nộp.")}/>}
    {batch&&<button onClick={()=>{if(confirm("Xóa đợt đã lưu và toàn bộ kết quả của đợt này?"))commit(()=>null,()=>"Đã xóa đợt. Bản nháp vẫn còn.")}}>Xóa đợt đã lưu</button>}
  </section>
}
