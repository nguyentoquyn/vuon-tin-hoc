import {quizBank} from "../lib/classQuiz";
import type {Submission} from "../lib/classResults";
import "./class-reports.css";
import "./class-evidence.css";
import {useState} from "react";

type Props={
  questions:typeof quizBank;
  entries:Submission[];
  title:string;
  onRemove:(alias:string)=>void;
};
const letter=(i:number)=>String.fromCharCode(65+i);
const rate=(n:number,d:number)=>d?Math.round(100*n/d)+"%":"—";

// Quote every field, collapse control characters, and neutralize spreadsheet formulas.
function cell(value:string|number){
  const s=String(value).replace(/[\u0000-\u001f\u007f]/g," ");
  const prefix=/^[\s\u200b-\u200f]*[=+@\-＝＋＠－]/u.test(s)?"'":"";
  return '"'+prefix+s.replaceAll('"','""')+'"';
}
function download(rows:(string|number)[][],filename="ket-qua-lop-hoc.csv"){
  const csv=rows.map(row=>row.map(cell).join(",")).join("\r\n");
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob(["\ufeff",csv],{type:"text/csv;charset=utf-8"}));
  link.download=filename;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}

export default function ClassReports({questions,entries,title,onRemove}:Props){
  const [search,setSearch]=useState("");
  const [score,setScore]=useState("");
  const disclosure=<p className="cr-disclosure">Học sinh tự báo cáo hoạt động. Điểm tính từ câu trả lời đã nhận. Mã học sinh không xác thực danh tính.</p>;
  if(!entries.length)return <section className="cr-empty cr-waiting" aria-label="Tổng hợp kết quả lớp">
    <strong>Chưa có bài nộp trong đợt này.</strong>
    {disclosure}
  </section>;
  const rows=entries.map(e=>({
    ...e,score:questions.filter((q,i)=>q.answer===e.answers[i]).length,
    completed:e.done.filter(Boolean).length,
    choices:questions.map((q,i)=>q.options[e.answers[i]]===undefined?"Bỏ qua":letter(e.answers[i]))
  }));
  const total=rows.length;
  const accuracy=rate(rows.reduce((n,r)=>n+r.score,0),total*questions.length);
  const complete=rows.filter(r=>r.completed===r.done.length).length;
  const distribution=Array.from({length:questions.length+1},(_,i)=>rows.filter(r=>r.score===i).length);
  const peak=Math.max(...distribution);
  const filtered=rows.filter(r=>(!score||r.score===Number(score))&&r.alias.toLowerCase().includes(search.trim().toLowerCase()));
  const breakdown=questions.map((q,i)=>{
    const counts=q.options.map((_,j)=>rows.filter(r=>r.answers[i]===j).length);
    const skipped=total-counts.reduce((a,b)=>a+b,0);
    return {q,i,counts,skipped,right:counts[q.answer]};
  }).sort((a,b)=>a.right-b.right);
  function exportQuestions(){
    download([
      ["Tiết học","Câu","Chủ đề","Nội dung","Đáp án","Số đúng","Tổng bài","Tỉ lệ đúng","Chọn A","Chọn B","Chọn C","Chọn D","Giải thích"],
      ...breakdown.map(({q,i,counts,right})=>[title,i+1,q.topic,q.prompt,letter(q.answer),right,total,rate(right,total),...counts,q.why])
    ],"phan-tich-cau-hoi.csv");
  }
  function exportResults(){
    download([
      ["Tiết học","Mã học sinh","Số câu đúng","Tổng số câu","Tỉ lệ đúng","Hoạt động tự báo đã làm","Tổng hoạt động",
        ...questions.map((q,i)=>`Câu ${i+1} · Đáp án ${letter(q.answer)} · ${q.prompt}`),
        ...rows[0].done.map((_,i)=>"Tự báo hoạt động "+(i+1))],
      ...rows.map(r=>[title,r.alias,r.score,questions.length,rate(r.score,questions.length),r.completed,r.done.length,
        ...r.choices,...r.done.map(d=>d?"Đã làm":"Chưa đánh dấu")])
    ]);
  }
  return <section className="cr" aria-label="Tổng hợp kết quả lớp">
    <div className="cr-head"><h3>Kết quả lớp</h3><button type="button" onClick={exportResults}>↓ Tải CSV</button></div>
    {disclosure}
    <div className="cr-summary">
    <div className="cr-stats">
      <div>Bài nộp<strong>{total}</strong></div>
      <div>Tỉ lệ đúng<strong>{accuracy}</strong></div>
      <div>Tự báo làm đủ<strong>{complete}/{total}</strong></div>
    </div>
    <figure className="cr-plot">
      <figcaption>Số bài theo số câu đúng</figcaption>
      <ol>
        {distribution.map((n,i)=><li key={i} aria-label={i+" câu đúng, "+n+" bài"}>
          <span aria-hidden="true">{n}</span>
          <i aria-hidden="true" style={{height:56*n/peak}}/>
          <b aria-hidden="true">{i}</b>
        </li>)}
      </ol>
    </figure>
    </div>
    <p className="cr-export-note">CSV lớp chứa mã học sinh, lựa chọn và đáp án. {questions.length>0&&"Chọn CSV theo câu để xem số liệu tổng hợp không kèm mã học sinh."}</p>
    {breakdown.length>0&&<>
      <div className="cr-tools"><h4>Phân tích câu hỏi</h4>
        <button type="button" onClick={exportQuestions}>↓ CSV theo câu</button>
      </div>
      <p>{breakdown[0].right===total?"Tất cả bài đã nhận đều trả lời đúng.":
        <>Gợi ý chữa <strong>câu {breakdown[0].i+1}</strong> trước. Có {total-breakdown[0].right}/{total} bài chưa trả lời đúng.</>}</p>
      {breakdown.map(({q,i,counts,right,skipped})=><details key={q.id}>
        <summary>Câu {i+1} · {q.topic} <b>{right}/{total} đúng</b>
          <progress aria-label={"Tỉ lệ đúng câu "+(i+1)} max={total} value={right}/>
        </summary>
        <p className="cr-prompt">{q.prompt}</p>
        {right<total&&<details>
          <summary>Nhóm cần ôn · {total-right} bài</summary>
          {skipped>0&&<p><strong>Bỏ qua · </strong>{rows.filter(r=>q.options[r.answers[i]]===undefined).map(r=>r.alias).join(", ")}</p>}
          {q.options.map((_,j)=>j!==q.answer&&counts[j]>0&&<p key={j}>
            <strong>Chọn {letter(j)} · </strong>
            {rows.filter(r=>r.answers[i]===j).map(r=>r.alias).join(", ")}
          </p>)}
        </details>}
        {q.options.map((answer,j)=><div key={j} className="cr-option" data-right={q.answer===j}>
          <span>{letter(j)} · {answer}{q.answer===j&&" ✓ Đúng"}</span>
          <strong>{counts[j]} lượt · {rate(counts[j],total)}</strong>
          <progress aria-label={"Chọn "+letter(j)} max={total} value={counts[j]}/>
        </div>)}
        {skipped>0&&<p>Bỏ qua · {skipped} lượt</p>}
        <p>{q.why}</p>
      </details>)}
    </>}
    <details className="cr-roster">
    <summary>Từng bài nộp · Hiện mã học sinh</summary>
    <div className="cr-filters">
      <label>Tìm mã học sinh<input type="search" autoComplete="off" value={search} onChange={e=>setSearch(e.target.value)}/></label>
      <label>Số câu đúng<select value={score} onChange={e=>setScore(e.target.value)}>
        <option value="">Tất cả</option>
        {distribution.map((n,i)=><option key={i} value={i}>{i}/{questions.length} · {n} bài</option>)}
      </select></label>
      <span role="status">{filtered.length}/{total} bài</span>
    </div>
    {filtered.map(r=><details key={r.alias}>
      <summary>{r.alias} <b>{r.score}/{questions.length} đúng</b></summary>
      <p>Đã đánh dấu {r.completed}/{r.done.length} hoạt động</p>
      <div className="cr-chips">{r.done.map((done,i)=><span key={i} data-ok={done}>{i+1} · {done?"Đã làm":"Chưa đánh dấu"}</span>)}</div>
      <p>Phiếu cuối tiết</p>
      <div className="cr-chips">{questions.map((q,i)=><span key={q.id} data-ok={r.answers[i]===q.answer}>
        {i+1} · {r.choices[i]} {r.answers[i]===q.answer?"✓":"→ "+letter(q.answer)}
      </span>)}</div>
      <button type="button" onClick={()=>{if(confirm("Xóa bài nộp của "+r.alias+" khỏi bảng kết quả trên máy này?"))onRemove(r.alias)}}>Xóa bài nộp</button>
    </details>)}
    </details>
  </section>;
}
