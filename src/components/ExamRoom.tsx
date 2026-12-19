import {useEffect,useLayoutEffect,useState} from "react";
import type {Mission} from "../lib/pythonMissions";
import {examPapers} from "../lib/examPapers";
import {examScore,type Attempt} from "../lib/examScore";
import {runExam} from "../lib/examRunner";
import {examRecall} from "../lib/examRecall";
import {recordCard} from "../lib/recallDeck";
import {ExamCatalog} from "./ExamCatalog";
import {ExamReport} from "./ExamReport";

type Job={id:string;seconds:number;sample:boolean};
type Run={
  imported?:boolean;
  flags?:string[];
  paper:string;start:number;end?:number;index:number;
  code:Record<string,string>;submitted:Record<string,string>;
  attempts:Attempt[];queue:Job[];
};
const key="vt-exam-1";
const stamp=(n:number)=>String(n).padStart(2,"0");
const clock=(s:number)=>[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(stamp).join(":");
const letter=(i:number)=>String.fromCharCode(65+i);
function valid(r:Run) {
  const p=examPapers.find(p=>p.id===r?.paper);
  return p && (!r.flags || (Array.isArray(r.flags)&&r.flags.every(id=>p.ids.includes(id)))) && p.ids[r.index] && Number.isFinite(r.start) && (!r.end||Number.isFinite(r.end)) &&
    Array.isArray(r.attempts) && r.attempts.every(a=>a && p.ids.includes(a.id) && (!a.problem||typeof a.problem==="string")) &&
    Array.isArray(r.queue) && r.queue.every(j=>j && p.ids.includes(j.id)) &&
    p.ids.every(id=>typeof r.code?.[id]==="string" && typeof r.submitted?.[id]==="string");
}

export default function ExamRoom({missions}:{missions:Mission[]}) {
  const [run,setRun]=useState<Run>();
  const [records,save]=useState<Run[]>([]);
  const [loaded,load]=useState(false);
  const [temporary,temp]=useState(false);
  const [level,select]=useState<"HSG"|"ICPC">("HSG");
  const [now,tick]=useState(0);
  const [notice,say]=useState("");
  const [failed,fail]=useState(false);
  const [confirm,ask]=useState(false);
  const [other,lock]=useState(false);
  const [recall,setRecall]=useState<{saved:number;failed:boolean}>();
  const paper=examPapers.find(p=>p.id===run?.paper);
  const deadline=run && paper ? run.start+paper.minutes*60000 : 0;
  const job=run?.queue[0];
  const remaining=Math.max(0,Math.ceil((deadline-now)/1000));

  useEffect(()=>{
    try {
      const data=JSON.parse(localStorage.getItem(key)||"{}");
      if(valid(data.run)) setRun(data.run);
      if(Array.isArray(data.records)) save(data.records.filter(valid));
    } catch {temp(true)}
    tick(Date.now());load(true);
    function conflict(e:StorageEvent) {if(e.key===key) lock(true)}
    window.addEventListener("storage",conflict);
    return ()=>window.removeEventListener("storage",conflict);
  },[]);
  useLayoutEffect(()=>{
    if(!loaded||other) return;
    try {localStorage.setItem(key,JSON.stringify({run,records}))}
    catch {temp(true)}
  },[loaded,run,records,other]);

  function close(at:number,manual=false) {
    setRun(r=>{
      if(!r || r.end || !paper) return r;
      const end=Math.min(at,deadline);
      const queue=r.queue.filter(j=>!j.sample);
      for(const id of r.imported && !manual?[]:paper.ids) {
        if(r.code[id].trim() && r.submitted[id]!==r.code[id] && !queue.some(j=>j.id===id))
          queue.push({id,seconds:Math.max(0,(end-r.start)/1000),sample:false});
      }
      return {...r,end,queue};
    });
    ask(false);say("");fail(false);
  }
  useEffect(()=>{
    if(!deadline || run?.end || other) return;
    function sync() {
      const t=Date.now();
      tick(t);
      if(t>=deadline) close(t);
    }
    sync();
    const timer=setInterval(sync,500);
    document.addEventListener("visibilitychange",sync);
    return ()=>{clearInterval(timer);document.removeEventListener("visibilitychange",sync)};
  },[deadline,run?.end,other]);

  useEffect(()=>{
    if(!job || !run || !paper || failed || other) return;
    const controller=new AbortController();
    const {signal}=controller;
    const task=missions.find(m=>m.id===job.id)!;
    const source=run.code[job.id];
    say("Đang mở Python…");
    runExam(task,source,job.seconds,paper.level==="HSG",job.sample,say,signal).then(a=>{
      if(signal.aborted) return;
      say((job.sample?"Chạy mẫu":"Nộp bài")+" · "+a.passed+"/"+a.total+" · "+(a.problem||"Chính xác!"));
      setRun(r=>!r || r.queue[0]!==job ? r : {...r,queue:r.queue.slice(1),
        attempts:job.sample?r.attempts:[...r.attempts,a],
        submitted:job.sample?r.submitted:{...r.submitted,[job.id]:source}});
    }).catch(()=>{if(!signal.aborted){fail(true);say("Chưa chấm được. Kiểm tra gói Python rồi thử lại. Lượt này chưa tính điểm.")}});
    return ()=>controller.abort();
  },[job,failed,other]);

  const complete=!!run?.end && !job;
  useEffect(()=>{
    if(!complete || !run || !paper || other) {
      setRecall(undefined);
      return;
    }
    if(records.some(r=>r.start===run.start)) return;
    let saved=0, failed=false;
    for(const {card,action} of examRecall(run,records,paper,missions)) {
      if(!recordCard(card,action)) failed=true;
      else if(action==="miss") saved++;
    }
    setRecall({saved,failed});
    save([run,...records].slice(0,5));
  },[complete,run,records,paper,other,missions]);
  if(other) return <p>Phòng thi đang mở ở thẻ khác. Hãy dùng một thẻ duy nhất và tải lại để lấy bản mới nhất.</p>;
  const warning=temporary && <p role="alert">Không lưu được trên thiết bị. Đừng tải lại hoặc đóng trang trong lúc thi.</p>;
  if(!run || !paper) return <>
    {warning}
    <div className="exam-level" role="group" aria-label="Thể thức thi">{(["HSG","ICPC"] as const).map(l=><button key={l} aria-pressed={l===level} onClick={()=>select(l)}>{l}</button>)}
      <span>{level==="HSG"?"100 điểm · Các bài có trọng số bằng nhau":"Xếp theo số bài đúng và thời gian phạt"}</span>
    </div>
    <p className="exam-rule">Đồng hồ vẫn chạy khi đóng trang. Hết giờ, Bíp chấm các bản nháp đã thay đổi.</p>
    <details className="exam-rules">
      <summary>Cách tính điểm và giới hạn chấm</summary>
      <p>{level==="HSG"?"Mỗi bài lấy tỉ lệ ca đúng cao nhất trong các lần nộp.":"Thời gian phạt bằng tổng số phút đến lần đúng đầu tiên của mỗi bài cộng 20 phút cho mỗi lần sai trước đó, trừ lỗi cú pháp."}</p>
      <p>Mỗi ca có 8 giây và 1 MiB đầu ra. Quá giờ một ca thì lượt nộp được 0 điểm. Nếu đã đóng trang, hãy mở lại để nhận kết quả.</p>
    </details>
    <ExamCatalog key={level} level={level} loaded={loaded} missions={missions} onStart={p=>{
        const start=Date.now();
        const code=Object.fromEntries(p.ids.map(id=>[id,""]));
        tick(start);say("");fail(false);ask(false);
        setRun({paper:p.id,start,index:0,code,submitted:code,attempts:[],queue:[]});
    }}/>
    {records.length>0 && <><h2>Lượt thi gần đây</h2>{records.map(r=><button key={r.start} onClick={()=>setRun(r)}>
      {examPapers.find(p=>p.id===r.paper)?.name} · {new Date(r.start).toLocaleString("vi-VN")}
    </button>)}<button onClick={()=>{if(window.confirm("Xóa lịch sử và mã bài thi trên máy này?"))save([])}}>Xóa lịch sử</button></>}
  </>;

  const tasks=paper.ids.map(id=>missions.find(m=>m.id===id)!);
  const task=tasks[run.index];
  const score=examScore(paper.level,paper.ids,run.attempts);
  const retry=failed && <button onClick={()=>fail(false)}>Thử chấm lại</button>;
  const flags=tasks.filter(m=>run.flags?.includes(m.id));
  if(complete) return <>
    {warning}
    <h2>{paper.name} · {run.end===deadline?"Hết giờ":"Đã nộp đề"}</h2>
    {recall && (recall.saved>0 || recall.failed) && <p role="status">
      {recall.saved>0 && <>Bíp đã lưu {recall.saved} bài cần ôn vào <a href="/ngoai-tuyen/#recall-deck">Sổ câu hay quên</a>. </>}
      {recall.failed && "Không cập nhật được một số thẻ trên thiết bị này."}
    </p>}
    <ExamReport missions={tasks} level={paper.level} attempts={run.attempts} elapsed={Math.max(0,Math.floor((run.end!-run.start)/1000))}/>
    <h2>Mã cuối cùng của bạn</h2>
    {tasks.map(m=><details key={m.id}><summary>{m.name}{flags.includes(m)?" · ⚑ Đã đánh dấu":""}</summary><pre>{run.code[m.id]||"Chưa viết mã"}</pre></details>)}
    <button onClick={()=>{select(paper.level);setRun(undefined)}}>Về danh sách đề</button>
  </>;
  if(run.end) return <section>{warning}<h2>Đã khóa bài · Còn {run.queue.length} bài cần chấm</h2><p role="status">{notice}</p>{retry}</section>;

  function submit(sample:boolean) {
    const t=Date.now();
    if(t>=deadline) return close(t);
    if(!run || job) return;
    setRun({...run,queue:[{id:task.id,seconds:Math.max(0,(t-run.start)/1000),sample}]});
  }
  const source=run.code[task.id];
  function jump(index:number){
    if(!run||job)return;
    if(Date.now()>=deadline)return close(Date.now());
    setRun({...run,index});say("");ask(false);
  }
  const marked=flags.includes(task);
  const time=new Date(deadline);
  return <>
    {warning}
    {run.imported && <p>Đề đã khôi phục. Hãy kiểm tra mã và chủ động nộp bài trước khi hết giờ. Bản nháp sẽ không tự chạy.</p>}
    <div className="exam-clock">
      <span>{paper.level} · {paper.level==="HSG"?score.points+"/100":score.solved+"/"+tasks.length+" bài · "+score.penalty+"′"}</span>
      <strong role="timer" data-low={remaining<=300}>{clock(remaining)}</strong>
      <button onClick={()=>ask(!confirm)}>Kết thúc</button>
    </div>
    <div className="exam-checkpoint">
      <span>Hạn nộp <time dateTime={time.toISOString()}>{time.toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit"})}</time></span>
      <span role="status">{remaining<=60?"Còn tối đa 1 phút":remaining<=300?"Còn tối đa 5 phút":""}</span>
      <div className="exam-flags">⚑ Xem lại · {flags.length}
        {flags.map(m=><button key={m.id} disabled={!!job} aria-label={"Xem lại bài "+letter(tasks.indexOf(m))} onClick={()=>jump(tasks.indexOf(m))}>{letter(tasks.indexOf(m))}</button>)}
      </div>
    </div>
    {confirm && <section><p>Nộp toàn bộ đề và chấm các bản nháp còn lại? Bạn đã viết mã cho {tasks.filter(m=>run.code[m.id].trim()).length}/{tasks.length} bài. {flags.length>0&&"Còn đánh dấu "+flags.map(m=>letter(tasks.indexOf(m))).join(", ")+"."}</p>
      <button onClick={()=>close(Date.now(),true)}>Xác nhận nộp đề</button><button onClick={()=>ask(false)}>Tiếp tục thi</button></section>}
    <h2>{paper.name}</h2>
    <div className="exam-taskline" role="group" aria-label="Chọn bài trong đề">{score.rows.map((row,i)=><button key={row.id} disabled={!!job} aria-pressed={run.index===i} onClick={()=>jump(i)}>
      {letter(i)} · {run.flags?.includes(row.id)?"⚑ ":""} {row.solved?"✓ Đúng":run.code[row.id]!==run.submitted[row.id]?"Nháp":row.tries?row.best?.passed+"/"+row.best?.total:"Chưa làm"}
    </button>)}</div>
    <div className="exam-work">
      <section><h2>{letter(run.index)}. {task.name}</h2>
        <button data-exam-flag aria-pressed={marked} disabled={!!job} onClick={()=>{
          if(Date.now()>=deadline)return close(Date.now());
          setRun({...run,flags:marked?flags.filter(m=>m!==task).map(m=>m.id):[...flags.map(m=>m.id),task.id]});
        }}>⚑ {marked?"Bỏ đánh dấu":"Đánh dấu xem lại"}</button>
        <p>{task.prompt}</p>
        <div className="exam-io">
          <div><b>Đầu vào mẫu</b><pre>{task.tests[0][0]}</pre></div>
          <div><b>Đầu ra mẫu</b><pre>{task.tests[0][1]}</pre></div>
        </div>
        <p>Chạy mẫu không tính điểm. Nộp bài để chấm toàn bộ dữ liệu.</p>
      </section>
      <section>
        <label>Python · {temporary?"Lưu tạm":"Tự lưu trên máy"}
          <textarea value={source} readOnly={!!job} spellCheck={false} autoCapitalize="off" autoCorrect="off" maxLength={30000}
            onChange={e=>{if(Date.now()>=deadline)return close(Date.now());say("");setRun({...run,code:{...run.code,[task.id]:e.target.value}})}}/>
        </label>
        <button disabled={!!job||!source.trim()} onClick={()=>submit(true)}>Chạy mẫu</button>
        <button disabled={!!job||!source.trim()||score.rows[run.index].solved} onClick={()=>submit(false)}>Nộp bài</button>
        <p role="status">{notice}</p>{retry}
        {job && <button onClick={()=>{fail(false);say("");setRun({...run,queue:[]})}}>Hủy lượt chạy</button>}
      </section>
    </div>
  </>;
}
