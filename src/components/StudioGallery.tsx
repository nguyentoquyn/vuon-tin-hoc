import {useRef,useState} from "react";
import {advancedTemplates,templates} from "../lib/studioTemplates";

type Sample=typeof templates[number];
const normalize=(s:string)=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d");
const index=templates.map(p=>normalize([p.name,p.topic,p.idea,p.code].join(" ")));
const advanced=new Set<Sample>(advancedTemplates);
const size=6;

export default function StudioGallery({visible,choose,active}:{
  visible:boolean;choose:(sample:Sample)=>void;active:{name:string}
}){
  const [query,search]=useState("");
  const [topic,filter]=useState("");
  const [level,setLevel]=useState("");
  const [special,setSpecial]=useState(false);
  const [page,go]=useState(0);
  const results=useRef<HTMLDivElement>(null);
  if(!visible)return <section id="studio-gallery" hidden/>;
  const needle=normalize(query.trim());
  const group=templates.filter((p,i)=>(!special||advanced.has(p))&&(!level||level===p.level)&&index[i].includes(needle));
  const counts=new Map<string,number>();
  for(const p of group)counts.set(p.topic,(counts.get(p.topic)??0)+1);
  if(topic&&!counts.has(topic))counts.set(topic,0);
  const topics=[...counts.keys()].sort((a,b)=>a.localeCompare(b,"vi"));
  const matches=group.filter(p=>!topic||topic===p.topic);
  const pages=Math.ceil(matches.length/size);
  function turn(next:number){
    go(next);
    requestAnimationFrame(()=>{
      const first=results.current?.querySelector("button");
      first?.focus({preventScroll:true});
      first?.scrollIntoView({block:"nearest"});
    });
  }
  function surprise(){
    const other=matches.filter(p=>p!==active);
    const pool=other.length?other:matches;
    const sample=pool[Math.floor(Math.random()*pool.length)];
    go(Math.floor(matches.indexOf(sample)/size));
    choose(sample);
  }
  return <section id="studio-gallery" hidden={!visible} aria-label="Kho dự án mẫu">
    <div className="studio-row">
      <input type="search" aria-label="Tìm dự án mẫu" placeholder="Tìm tên, ý tưởng, mã…" value={query} onChange={e=>{search(e.target.value);go(0)}}/>
      <select aria-label="Chủ đề mẫu" value={topic} onChange={e=>{filter(e.target.value);go(0)}}>
        <option value="">Mọi chủ đề</option>
        {topics.map(t=><option key={t} value={t}>{t} ({counts.get(t)})</option>)}
      </select>
      <select aria-label="Độ khó mẫu" value={level} onChange={e=>{setLevel(e.target.value);go(0)}}>
        <option value="">Mọi độ khó</option>
        {["Cơ bản","THPT","HSG","ICPC"].map(l=><option key={l} disabled={special&&l==="Cơ bản"}>{l}</option>)}
      </select>
      <button aria-pressed={special} className={special?"studio-save":""} onClick={()=>{
        setSpecial(!special);filter("");go(0);
        if(!special&&level==="Cơ bản")setLevel("");
      }}>{special?"✓ ":""}Chuyên đề nâng cao</button>
      <button className="studio-new" disabled={!matches.length} onClick={surprise}>⚄ Bíp chọn giúp</button>
    </div>
    <div className="studio-samples" ref={results}>{matches.slice(page*size,page*size+size).map(p=>
      <button key={p.name} onClick={()=>choose(p)} aria-current={active===p||undefined}>
        <small>{p.level} · {p.topic}</small>
        <strong>{p.name}</strong>
        <span>{p.idea}</span>
      </button>)}</div>
    <div className="studio-row">
      <span role="status">{matches.length?matches.length+" mẫu · Trang "+(page+1)+"/"+pages:"Không có mẫu phù hợp"}</span>
      {(topic||level||query||special)&&<button onClick={()=>{search("");filter("");setLevel("");setSpecial(false);go(0)}}>Xóa lọc</button>}
      {pages>1&&<>
        <button aria-label="Trang mẫu trước" disabled={!page} onClick={()=>turn(page-1)}>←</button>
        <button aria-label="Trang mẫu sau" disabled={page+1>=pages} onClick={()=>turn(page+1)}>→</button>
      </>}
    </div>
  </section>
}
