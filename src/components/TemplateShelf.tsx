import {useState} from "react";
import type {Template} from "../lib/teacherTemplates";
import type {ClassItem,Plan} from "../lib/classPlan";

export type Sample=Template&{plan:Plan};
export default function TemplateShelf({samples,items,apply,hasDraft}:{samples:Sample[];items:Map<string,ClassItem>;apply:(p:Plan)=>void;hasDraft:boolean}){
  const [key,choose]=useState(()=>new URLSearchParams(location.search).get("mau"));
  const [message,say]=useState("");
  const selected=samples.find(s=>s.key===key)??samples.find(s=>s.key==="tin-7-15")!;
  const byGrade=samples.filter(s=>s.grade===selected.grade);
  function select(key:string){choose(key);say("")}
  return <details className="plan-card template-shelf" open={!!key||!hasDraft}>
    <summary>Tiết học mẫu · 45 phút <small>SGK Kết nối tri thức</small></summary>
    <div className="template-controls">
      <select aria-label="Lớp của tiết mẫu" value={selected.grade} onChange={e=>{
        const list=samples.filter(s=>s.grade===+e.target.value);
        select((list.find(s=>s.plan.quiz?.length)??list[0]).key);
      }}>
        {[...new Set(samples.map(s=>s.grade))].map(g=><option key={g} value={g}>Lớp {g}</option>)}
      </select>
      <select aria-label="Sách của tiết mẫu" value={selected.book} onChange={e=>select(byGrade.find(s=>s.book===e.target.value)!.key)}>
        {[...new Set(byGrade.map(s=>s.book))].map(b=><option key={b}>{b}</option>)}
      </select>
      <select aria-label="Bài của tiết mẫu" value={selected.key} onChange={e=>select(e.target.value)}>
        {byGrade.filter(s=>s.book===selected.book).map(s=><option key={s.key} value={s.key}>{s.number}. {s.title}{s.plan.quiz?" · Có phiếu":""}</option>)}
      </select>
    </div>
    <div className="template-flow">{selected.plan.steps.map(s=>{
      const item=items.get(s.id)!;
      return <div key={s.id}><b>{item.kind} · {s.minutes}′</b><br/>{item.title}</div>
    })}</div>
    <div className="plan-controls">
      <button onClick={()=>{
        if(hasDraft&&!confirm("Thay bản nháp hiện tại bằng tiết mẫu? Các đợt đã giao vẫn được giữ."))return;
        apply(selected.plan);say("Đã đưa mẫu vào bàn soạn. Bạn có thể đổi thời lượng và câu hỏi.");
        document.querySelector<HTMLInputElement>(".planner input")?.focus();
      }}>Dùng mẫu 45 phút</button>
      <span>{selected.plan.quiz?selected.plan.quiz.length+" câu cuối tiết":"Chọn thêm câu hỏi sau khi dùng mẫu"}</span>
      <a href={selected.url}>Mở bài SGK ↗</a>
    </div>
    <small role="status">{message}</small>
  </details>
}
