import {papers} from "../data/graduation/index.ts";
import {freshRun,grade,offset,topics,type Branch,type Paper,type Run,type Topic} from "./graduation.ts";

const bank=papers.flatMap(p=>[...p.mc,...p.common,...p.ict,...p.cs]);
const ids=bank.map((_,i)=>i);
const trackStart=(branch:Branch)=>branch==="ict"?26:28;
function reference(run:Run,i:number){
  return run.refs?.[i]??(Number(run.id)-1)*30+i+(i>=26&&run.branch==="cs"?2:0);
}
export function paperFor(run:Run):Paper{
  if(!run.refs)return papers[Number(run.id)-1];
  const selected=run.refs.map(ref=>bank[ref]);
  const drill=run.id==="topic";
  const cases=selected.filter(q=>"items" in q);
  return {id:run.id,title:drill?topics[selected[0].topic][0]:"Đề Bíp chọn",
    mc:selected.filter(q=>"options" in q),common:drill?cases:cases.slice(0,2),
    ict:!drill&&run.branch==="ict"?cases.slice(2):[],
    cs:!drill&&run.branch==="cs"?cases.slice(2):[]};
}

export function profile(history:Run[],branch:Branch){
  const seen=new Set<number>();
  const mistakes=new Map<number,number>();
  const resolved=new Set<number>();
  const weights=new Map<Topic,number>();
  // Newest first. A more recent correct answer retires that exact statement.
  // Blank answers neither create errors nor erase an earlier one.
  history.forEach((run,age)=>{
    for(const {index,keys,topic} of grade(paperFor(run),run).results){
      const ref=reference(run,index),slot=ref%30;
      if(slot>=26&&run.branch!==branch)continue;
      keys.forEach((key,j)=>{
        const answer=run.answers[offset(index,run)+j];
        if(answer===null)return;
        seen.add(ref);
        const item=ref*4+j;
        if(resolved.has(item))return;
        if(answer===key){resolved.add(item);return}
        const weight=1/(1+age*.2);
        mistakes.set(ref,(mistakes.get(ref)??0)+weight);
        weights.set(topic,(weights.get(topic)??0)+weight);
      });
    }
  });
  const focus=[...weights].sort((a,b)=>b[1]-a[1]).map(([t])=>t);
  return {seen,mistakes,weights,focus};
}

export function practice(history:Run[],branch:Branch,topic:Topic|null,timed:boolean,start=Date.now()){
  const {seen,mistakes,weights,focus}=profile(history,branch);
  if(!topic&&!focus.length)return null;
  const track=trackStart(branch);
  const pool=ids.filter(i=>!topic||bank[i].topic===topic);
  const random=()=>Math.max(1e-9,Math.random());
  function pick(from:number,to:number,count:number,retry:number){
    const candidates=pool.filter(i=>i%30>=from&&i%30<to);
    const wrong=candidates.filter(i=>mistakes.has(i)).sort((a,b)=>mistakes.get(b)!-mistakes.get(a)!);
    const result=wrong.slice(0,retry);
    // Weighted sampling without replacement. Retain broad coverage in full exams.
    const ranked=candidates.filter(i=>!result.includes(i)).map(i=>{
      const weight=weights.get(bank[i].topic)??0;
      return {i,rank:(seen.has(i)?100:0)-Math.log(random())/(1+Math.min(8,weight*3))};
    }).sort((a,b)=>a.rank-b.rank);
    if(!topic&&from===0){
      for(const t of Object.keys(topics)){
        if(result.some(i=>bank[i].topic===t))continue;
        const match=ranked.find(({i})=>bank[i].topic===t);
        if(match)result.push(match.i);
      }
    }
    for(const {i} of ranked){
      if(result.length===count)break;
      if(!result.includes(i))result.push(i);
    }
    return result.map(i=>({i,r:random()})).sort((a,b)=>a.r-b.r).map(x=>x.i);
  }
  const run=freshRun(topic?"topic":"adaptive",branch,!topic&&timed,start);
  if(topic){
    const cases=pick(24,26,2,1);
    const extra=pick(track,track+2,2,1);
    const combined=[...extra,...cases].sort((a,b)=>(mistakes.get(b)??0)-(mistakes.get(a)??0));
    run.refs=[...pick(0,24,8,3),...combined.slice(0,2)];
    run.answers=Array(offset(run.refs.length,run)).fill(null);
  }else{
    run.refs=[...pick(0,24,24,8),...pick(24,26,2,1),...pick(track,track+2,2,1)];
  }
  return run;
}
