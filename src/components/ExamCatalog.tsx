import {useMemo,useState} from "react";
import type {Mission} from "../lib/pythonMissions";
import {examPapers,type ExamPaper} from "../lib/examPapers";

const labels=["Khởi động","Vận dụng","Chuyên sâu"];
const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d");
export function ExamCatalog({level,missions,loaded,onStart}:{
  level:ExamPaper["level"];missions:Mission[];loaded:boolean;onStart:(p:ExamPaper)=>void;
}) {
  const [query,search]=useState("");
  const [duration,time]=useState("");
  const [rank,grade]=useState("");
  const [topic,filter]=useState("");
  const [limit,show]=useState(6);
  const papers=useMemo(()=>{
    const index=new Map(missions.map(m=>[m.id,m]));
    return examPapers.filter(p=>p.level===level).map(p=>{
      const tasks=p.ids.map(id=>index.get(id)!);
      const topics=[...new Set(tasks.map(m=>m.topic))];
      const tier=p.difficulty ?? (p.minutes<=60 ? 1 : p.minutes<=120 ? 2 : 3);
      return {p,topics,tier,text:normalize([p.id,p.name,...topics,...tasks.map(m=>m.name)].join(" "))};
    });
  },[missions,level]);
  const topics=[...new Set(papers.flatMap(p=>p.topics))].sort((a,b)=>a.localeCompare(b,"vi"));
  const found=papers.filter(({p,tier,topics,text})=>
    (!rank || tier===Number(rank)) && (!topic || topics.includes(topic)) &&
    (!duration || duration===(p.minutes<=60?"short":p.minutes<=120?"mid":"long")) &&
    text.includes(normalize(query.trim())));
  return <>
    <div className="exam-search">
      <input type="search" aria-label="Tìm đề thi" placeholder="Tìm tên đề, bài, chuyên đề…" value={query} onChange={e=>{search(e.target.value);show(6)}}/>
      <select aria-label="Độ khó" value={rank} onChange={e=>{grade(e.target.value);show(6)}}>
        <option value="">Mọi độ khó</option>
        {labels.map((l,i)=><option key={l} value={i+1}>{l}</option>)}
      </select>
      <select aria-label="Thời lượng" value={duration} onChange={e=>{time(e.target.value);show(6)}}>
        <option value="">Mọi thời lượng</option><option value="short">Tối đa 60 phút</option>
        <option value="mid">61–120 phút</option><option value="long">Trên 120 phút</option>
      </select>
      <select aria-label="Chuyên đề thi" value={topic} onChange={e=>{filter(e.target.value);show(6)}}>
        <option value="">Mọi chuyên đề</option>
        {topics.map(t=><option key={t}>{t}</option>)}
      </select>
    </div>
    <span role="status">{found.length ? found.length+"/"+papers.length+" đề "+level : "Không có đề phù hợp. Thử bỏ bớt bộ lọc."}</span>
    {(query||duration||rank||topic) && <button onClick={()=>{search("");time("");grade("");filter("");show(6)}}>Xóa lọc</button>}
    <div className="exam-grid">{found.slice(0,limit).map(({p,topics,tier})=><section key={p.id}>
      <div className="exam-duration"><strong>{p.minutes}</strong> phút</div>
      <div><h2>{p.name}</h2>
        <details><summary>Xem chuyên đề ({topics.length})</summary>{topics.join(" · ")}</details>
      </div>
      <span className="exam-tier"><i aria-hidden="true" data-tier={tier}/>{labels[tier-1]} · {p.ids.length} bài</span>
      <button disabled={!loaded} onClick={()=>onStart(p)}>Bắt đầu thi</button>
    </section>)}</div>
    {limit<found.length && <button onClick={()=>show(limit+6)}>Xem thêm đề ({found.length-limit})</button>}
  </>;
}
