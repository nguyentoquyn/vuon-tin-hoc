import {useState} from "react";
import {quizBank} from "../lib/classQuiz";
import {normalize} from "../lib/catalogFilters";
import type {Plan} from "../lib/classPlan";

export default function QuizPicker({plan,set}:{plan:Plan;set:(p:Plan)=>void}){
  const [query,search]=useState("");
  const [topic,filter]=useState("");
  const [grade,pick]=useState(0);
  const [shown,more]=useState(6);
  const selected=plan.quiz??[];
  const pool=quizBank.filter(q=>!grade||q.grade===grade);
  const words=normalize(query).trim().split(/\s+/);
  const matches=pool.filter(q=>(!topic||q.topic===topic)&&words.every(w=>normalize(q.prompt+" "+q.topic).includes(w)));
  function add(ids:string[]){
    set({...plan,quiz:[...new Set([...selected,...ids])].slice(0,10)});
  }
  const next=matches.filter(q=>!selected.includes(q.id)).slice(0,Math.min(3,10-selected.length));
  return <div className="quiz-picker">
    <h3>Ngân hàng · {quizBank.length} câu</h3>
    <input type="search" aria-label="Tìm câu hỏi" placeholder="Tìm câu hỏi, chủ đề…" value={query} onChange={e=>{search(e.target.value);more(6)}}/>
    <div className="as-row">
      <select aria-label="Lớp của câu hỏi" value={grade} onChange={e=>{pick(+e.target.value);filter("");more(6)}}>
        <option value={0}>Tất cả lớp</option>
        {Array.from({length:10},(_,i)=><option value={i+3} key={i}>Lớp {i+3}</option>)}
      </select>
      <select aria-label="Chủ đề phiếu" value={topic} onChange={e=>{filter(e.target.value);more(6)}}>
        <option value="">Tất cả chủ đề</option>
        {[...new Set(pool.map(q=>q.topic))].map(t=><option key={t}>{t}</option>)}
      </select>
      <small role="status">{matches.length} kết quả</small>
      {next.length>0&&<button onClick={()=>add(next.map(q=>q.id))}>Thêm {next.length} câu đầu chưa chọn</button>}
    </div>
    {matches.slice(0,shown).map(q=>{
      const active=selected.includes(q.id);
      return <div key={q.id}>
        <button className="as-question" aria-pressed={active} disabled={!active&&selected.length>=10}
          onClick={()=>active?set({...plan,quiz:selected.filter(id=>id!==q.id)}):add([q.id])}>
          <small>{active?"✓":"＋"} Lớp {q.grade} · {q.topic}</small><br/>{q.prompt}
        </button>
        <details><summary>Xem lựa chọn và lời giải</summary>
          <ol type="A">{q.options.map((o,i)=><li key={i}>{o}{i===q.answer?" ✓":""}</li>)}</ol>
          <p>{q.why}</p></details>
      </div>
    })}
    {matches.length>shown&&<button onClick={()=>more(shown+6)}>Xem thêm câu hỏi</button>}
  </div>
}
