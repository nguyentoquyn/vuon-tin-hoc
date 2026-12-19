import Bip from "./Bip";
import {useEffect,useRef,useState} from "react";
import {papers} from "../data/graduation";
import {paperFor,practice,profile} from "../lib/graduationPractice";
import {topics,runName,mcCount,type Topic,branches,deadline,examKey,filled,finalize,freshRun,grade,numberOf,offset,questions,readBook,
  type Book,type Branch,type Run} from "../lib/graduation";
import GraduationResult from "./GraduationResult";

const modes={exam:"Kho 50 đề",topic:"Luyện chuyên đề",adaptive:"Bíp chọn theo lỗi"};
const title=(run:Run)=>run.id==="topic"?paperFor(run).title:runName(run);
const branchName=(run:Run)=>run.branch.toUpperCase();
const clock=(seconds:number)=>[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,"0")).join(":");
const focusTop=()=>requestAnimationFrame(()=>document.querySelector<HTMLElement>(".grad h1")?.focus());

export default function Graduation(){
  const [book,setBook]=useState<Book>({active:null,history:[]});
  const [ready,setReady]=useState(false);
  const [warning,setWarning]=useState(false);
  const [result,setResult]=useState<Run|null>(null);
  const [mode,setMode]=useState<keyof typeof modes>("exam");
  const [topic,setTopic]=useState<Topic>("program");
  const [id,choose]=useState("01");
  const [branch,track]=useState<Branch>("ict");
  const [timed,time]=useState(true);
  const [now,tick]=useState(0);
  const latest=useRef(book);
  const persisted=useRef<string|null>(null);
  const temporary=useRef(false);
  function adopt(b:Book){
    latest.current=b;
    setBook(b);
  }
  function load(){
    if(temporary.current)return;
    try{
      persisted.current=localStorage.getItem(examKey);
      const saved=readBook(persisted.current);
      adopt(saved);
      if(saved.active)track(saved.active.branch);
      setResult(null);
      checkTime();
    }catch{temporary.current=true;setWarning(true)}
  }
  function save(next:Book){
    if(!temporary.current)try{
      // Another tab may have submitted before its storage event arrives.
      if(localStorage.getItem(examKey)!==persisted.current){load();return false}
      const text=JSON.stringify(next);
      localStorage.setItem(examKey,text);
      persisted.current=text;
    }catch{temporary.current=true;setWarning(true)}
    adopt(next);
    return true;
  }
  function submit(){
    if(!latest.current.active)return;
    const next=finalize(latest.current,Date.now());
    if(save(next)){setResult(next.history[0]);focusTop()}
  }
  function checkTime(){
    const run=latest.current.active;
    const current=Date.now();
    tick(current);
    if(run&&current>=deadline(run)){submit();return true}
    return false;
  }
  useEffect(()=>{
    load();setReady(true);
    const sync=(event:StorageEvent)=>{if(!event.key||event.key===examKey)load()};
    const resume=(event:PageTransitionEvent)=>{if(event.persisted&&!temporary.current)load();else checkTime()};
    window.addEventListener("storage",sync);
    window.addEventListener("pageshow",resume);
    document.addEventListener("visibilitychange",checkTime);
    return ()=>{
      window.removeEventListener("storage",sync);
      window.removeEventListener("pageshow",resume);
      document.removeEventListener("visibilitychange",checkTime);
    };
  },[]);
  const run=book.active;
  useEffect(()=>{
    if(!run?.timed)return;
    const timer=setInterval(checkTime,1000);
    return ()=>clearInterval(timer);
  },[run?.timed,run?.start]);
  const drill=mode==="topic",page=Math.floor((Number(id)-1)/10);
  const insights=run||result?null:profile(book.history,branch);
  function start(){
    if(latest.current.active)return;
    const start=Date.now();
    tick(start);
    const active=mode==="exam"?freshRun(id,branch,timed,start):practice(book.history,branch,drill?topic:null,timed,start);
    if(active&&save({...book,active}))focusTop();
  }
  return <div className="grad" data-phase={run?"session":result?"report":"catalog"}>
    <header className="g-row">
      <Bip size={82} still={!!run} pose={run?"focus":result?result.answers.includes(null)?"review":"finish":mode==="adaptive"?"hint":mode==="topic"?"read":"hello"}/>
      <div><strong>TIN HỌC · {run?runName(run)+" · "+branchName(run):result?"KẾT QUẢ · "+title(result)+" · "+branchName(result):"LỚP 12"}</strong>
      <h1 tabIndex={-1}>{run?paperFor(run).title:result?"Cùng Bíp chữa bài":"Luyện thi tốt nghiệp THPT"}</h1></div>
    </header>
    {warning&&<p role="alert">Không thể lưu trên máy này. Bài làm chỉ còn trong thẻ đang mở.</p>}
    {run?<Session key={run.start} run={run} now={now} submit={submit} change={patch=>{
      if(!checkTime()&&latest.current.active===run)save({...book,active:{...run,...patch}});
    }}/>:result?<GraduationResult key={result.start} run={result} paper={paperFor(result)} train={t=>{setTopic(t);track(result.branch);setMode("topic");setResult(null);focusTop()}} back={()=>{setResult(null);focusTop()}}/>:
    <>
      <div className="g-row g-modes" role="group" aria-label="Cách luyện">
        {(Object.keys(modes) as (keyof typeof modes)[]).map(k=><button key={k} aria-pressed={mode===k} onClick={()=>setMode(k)}>{modes[k]}</button>)}
      </div>
      <div className="g-layout">
        <div className="g-card">
          {mode==="exam"?<>
            <div className="g-row g-meta"><h2>Chọn đề luyện</h2><small>★ Đã nộp gần đây</small></div>
            <div className="g-pages">{[0,1,2,3,4].map(i=><button key={i} aria-pressed={page===i} onClick={()=>choose(papers[i*10].id)}>{i*10+1}–{i*10+10}</button>)}</div>
            <div className="g-options g-numbers">{papers.slice(page*10,page*10+10).map(p=>{
              const done=book.history.some(r=>r.id===p.id&&r.branch===branch);
              return <button key={p.id} aria-label={"Đề "+p.id+(done?", đã nộp":"")} aria-pressed={p.id===id} onClick={()=>choose(p.id)}>
                {p.id}{done&&<sup>★</sup>}</button>
            })}</div>
          </>:drill?<>
            <h2>Chọn một chuyên đề</h2>
            <div className="g-topics">{(Object.keys(topics) as Topic[]).map(t=><button key={t} aria-pressed={topic===t} onClick={()=>setTopic(t)}>{topics[t][0]}</button>)}</div>
          </>:<>
            <h2>Bíp sẽ chọn câu nào?</h2>
            {insights?.focus.length?<><p>Trong lịch sử gần đây, bạn còn {insights.mistakes.size} câu từng làm sai cần ôn. Bíp ưu tiên các chủ đề sau.</p>
              <ol className="g-focus">{insights.focus.slice(0,3).map(t=><li key={t}>{topics[t][0]}</li>)}</ol>
              <p>Bạn sẽ gặp lại một số câu sai và luyện thêm câu mới cùng chủ đề. Ý bỏ trống không tính là lỗi.</p></>:
              <><p>Chưa có lỗi cần ôn ở phần chung và nhánh {branch.toUpperCase()}. Hãy làm thử một chuyên đề để Bíp hiểu bạn hơn.</p>
              <button onClick={()=>setMode("topic")}>Chọn chuyên đề →</button></>}
          </>}
          <h2>Định hướng</h2>
          <div className="g-options g-pair">{(["ict","cs"] as const).map(k=><button key={k} onClick={()=>track(k)} aria-pressed={branch===k}>
            <b>{k.toUpperCase()}</b>{branches[k]}</button>)}</div>
        </div>
        <div className="g-card g-ticket">
          <h2 aria-live="polite" aria-atomic="true">
            <span className="g-serial">{mode==="exam"?"Đề "+id:drill?"Luyện nhanh":"Ôn lỗi"} · {branch.toUpperCase()}</span>
            {mode==="exam"?papers[Number(id)-1].title:drill?topics[topic][0]:"Đề Bíp chọn"}
          </h2>
          {drill?<><p><b>8 câu chọn đáp án</b> và tối đa 2 tình huống đúng/sai nếu có trong nhánh này.</p>
          <p>Luyện tự do. Bíp đếm số ý đúng và giải thích từng đáp án sau khi nộp.</p></>:<>
          <p><b>Phần I</b> · 24 câu chọn đáp án<br/>Mỗi câu đúng được 0,25 điểm.</p>
          <p><b>Phần II</b> · 4 câu đúng/sai<br/>2 câu chung và 2 câu {branch.toUpperCase()}. Đúng 1, 2, 3 hoặc 4 ý trong một câu được lần lượt 0,1 / 0,25 / 0,5 / 1 điểm.</p>
          <div className="g-row"><button aria-pressed={timed} onClick={()=>time(true)}>50 phút</button>
            <button aria-pressed={!timed} onClick={()=>time(false)}>Tự do</button></div>
          <small>{timed?"Đồng hồ vẫn chạy khi đóng trang. Hết giờ tự nộp.":"Luyện theo nhịp riêng, không giới hạn thời gian."}</small></>}
          <button className="primary" disabled={!ready||(mode==="adaptive"&&!insights?.focus.length)} onClick={start}>Bắt đầu làm bài →</button>
        </div>
      </div>
      <p>Đề do Vườn Tin Học biên soạn. Máy này lưu 12 lượt gần nhất. <a href="/thi-thu/">Thi thử HSG và ICPC ↗</a></p>
      {book.history.length>0&&<section className="g-card"><h2>Lịch sử làm bài</h2>
        <div className="g-options">{book.history.map((r,i)=><button key={i} onClick={()=>{setResult(r);focusTop()}}>
          <b>{r.id==="topic"?grade(paperFor(r),r).skills[0].correct+"/"+r.answers.length+" ý":(grade(paperFor(r),r).total/100).toLocaleString("vi-VN")+"/10"}</b>
          {title(r)} · {branchName(r)} · {new Date(r.start).toLocaleString("vi-VN")} ↗</button>)}</div>
      </section>}
    </>}
  </div>;
}

function Session({run,now,change,submit}:{run:Run;now:number;change:(patch:Partial<Run>)=>void;submit:()=>void}){
  const {index,answers,flags,branch}=run;
  const list=questions(paperFor(run),branch);
  const q=list[index],mc=mcCount(run);
  const base=offset(index,run);
  const blank=answers.filter(a=>a===null).length;
  const seconds=Math.max(0,Math.ceil((deadline(run)-now)/1000));
  const dialog=useRef<HTMLDialogElement>(null);
  const marked=flags.includes(index);
  const flagged=flags.slice().sort((a,b)=>a-b);
  const nextFlag=flagged.find(i=>i>index)??flagged[0];
  const end=run.timed?new Date(deadline(run)):null;
  const milestone=!end?"":seconds<=60?"Còn tối đa 1 phút":seconds<=300?"Còn tối đa 5 phút":"";
  function reviewFlags(){
    dialog.current?.close();
    if(nextFlag!==undefined)go(nextFlag);
  }
  const go=(index:number)=>{change({index});focusTop()};
  function answer(pos:number,value:number){
    const next=answers.slice();
    next[pos]=next[pos]===value?null:value;
    change({answers:next});
  }
  return <>
    <div className="g-meter g-row">
      <strong role="timer" aria-live="off" aria-label={run.timed?"Thời gian còn lại":"Luyện tự do"} data-low={seconds<=300}>{run.timed?clock(seconds):"Tự do"}</strong>
      <progress value={answers.length-blank} max={answers.length} aria-label="Số đáp án đã chọn"/>
      <span>{answers.length-blank}/{answers.length} ý</span>
      <button className="primary" onClick={()=>dialog.current?.showModal()}>Nộp bài</button>
      <div className="g-checkpoint">
        <b>{branchName(run)}</b>
        {end&&<time dateTime={end.toISOString()}>Hạn nộp {end.toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</time>}
        <span role="status">{milestone}</span>
        {flagged.length>0&&<button onClick={reviewFlags} aria-label={"Xem lại câu đánh dấu tiếp theo, tổng "+flagged.length}>★ {flagged.length}</button>}
      </div>
    </div>
    <div className="g-layout">
      <section className="g-card">
        <div className="g-row g-meta"><strong>Câu {numberOf(index,branch,run)} · {run.id==="topic"?"Luyện nhanh":index<26?"Chung":branchName(run)}</strong>
          <button aria-pressed={marked} onClick={()=>change({flags:marked?flags.filter(f=>f!==index):[...flags,index]})}>{marked?"★ Đã đánh dấu":"☆ Đánh dấu"}</button></div>
        <h2 className="g-ask">{q.ask}</h2>
        {"items" in q?q.items.map((item,i)=><div className="g-statement" role="group" key={i} aria-labelledby={"statement-"+i}>
          <span id={"statement-"+i}><b>{"abcd"[i]})</b> {item.text}</span>
          <div className="g-row">{[1,0].map(v=><button key={v} aria-pressed={answers[base+i]===v} onClick={()=>answer(base+i,v)}>{v?"Đúng":"Sai"}</button>)}</div>
        </div>):<div className="g-options">{q.options.map((opt,i)=><button key={i} aria-pressed={answers[base]===i} onClick={()=>answer(base,i)}>
          <b>{"ABCD"[i]}</b><span>{opt}</span></button>)}</div>}
        <div className="g-row g-meta g-step"><button disabled={!index} onClick={()=>go(index-1)}>← Trước</button>
          {index<list.length-1?<button onClick={()=>go(index+1)}>Tiếp →</button>:<button onClick={()=>dialog.current?.showModal()}>Kiểm tra bài</button>}</div>
      </section>
      <aside className="g-card">
        <h2>Phiếu trả lời</h2>
        {(list.length>mc?[0,mc]:[0]).map(start=><div key={start}><p>{start?"II · Đúng/sai · "+branchName(run):"I · Chọn một đáp án"}</p>
          <div className="g-grid">{list.map((_,i)=>{
            if(start?i<mc:i>=mc)return null;
            const n=filled(run,i),full=n===(i<mc?1:4);
            return <button key={i} aria-current={i===index?"step":undefined} data-full={full} onClick={()=>go(i)}
              aria-label={"Câu "+numberOf(i,branch,run)+", "+(full?"đã làm":n?"đã chọn "+n+" ý":"chưa làm")+(flags.includes(i)?", đánh dấu":"")}>
              {numberOf(i,branch,run).split(" · ")[1]}{flags.includes(i)&&<sup>★</sup>}{!!n&&!full&&<small>{n}/4</small>}</button>
          })}</div></div>)}
        <p><small>Ô xanh đã đủ ý · ★ Cần xem lại</small></p>
        {blank>0&&<button onClick={()=>go(list.findIndex((_,i)=>filled(run,i)<(i<mc?1:4)))}>Tới câu còn trống →</button>}
      </aside>
    </div>
    <dialog ref={dialog} className="g-card" aria-labelledby="g-confirm">
      <h2 id="g-confirm">Nộp bài · {title(run)} · {branchName(run)}?</h2>
      <p>Còn {blank} ý trống và {flags.length} câu đánh dấu.</p>
      {flagged.length>0&&<div className="g-row g-review">{flagged.map(i=><button key={i} onClick={()=>{dialog.current?.close();go(i)}}>★ {numberOf(i,branch,run)}</button>)}</div>}
      <div className="g-row"><button onClick={()=>dialog.current?.close()}>Làm tiếp</button><button className="primary" onClick={submit}>Xác nhận nộp</button></div>
    </dialog>
  </>;
}
