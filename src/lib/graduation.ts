export const topics={
  ai:["Trí tuệ nhân tạo","trí tuệ nhân tạo"],
  network:["Mạng và Internet","mạng máy tính"],
  ethics:["Đạo đức và an toàn số","an toàn số"],
  data:["Dữ liệu và CSDL","cơ sở dữ liệu"],
  web:["Thiết kế web","HTML"],
  program:["Lập trình và thuật toán","Python"],
  digital:["Ứng dụng tin học","ứng dụng tin học"],
} as const;
export type Topic=keyof typeof topics;
export type Choice={topic:Topic;ask:string;options:string[];answer:number;why:string};
export type Case={topic:Topic;ask:string;items:{text:string;answer:boolean;why:string}[]};
export type Paper={id:string;title:string;mc:Choice[];common:Case[];ict:Case[];cs:Case[]};
export type Branch="ict"|"cs";
export const branches={ict:"Tin học ứng dụng",cs:"Khoa học máy tính"};
export const examKey="vt-graduation-v1";
export const duration=50*60000;
export type Run={
  id:string;refs?:number[];branch:Branch;start:number;end:number|null;timed:boolean;
  answers:(number|null)[];flags:number[];index:number;
};
export type Book={active:Run|null;history:Run[]};
export function freshRun(id:string,branch:Branch,timed:boolean,start=Date.now()):Run{
  return {id,branch,timed,start,end:null,index:0,answers:Array(40).fill(null),flags:[]};
}
export const deadline=(run:Run)=>run.timed?run.start+duration:Infinity;
export function finalize(book:Book,now:number):Book{
  const run=book.active;
  if(!run)return book;
  const end=Math.max(run.start,Math.min(now,deadline(run)));
  return {active:null,history:[{...run,end},...book.history].slice(0,12)};
}
export const mcCount=(run:Run)=>run.id==="topic"?8:24;
export const runName=(run:Run)=>run.id==="topic"?"Chuyên đề":run.id==="adaptive"?"Đề Bíp chọn":"Đề "+run.id;

// A reference addresses one of 30 fixed slots per paper, including both tracks.
function validSelection(run:Run){
  if(/^(?:0[1-9]|[1-4][0-9]|50)$/.test(run.id))return run.refs===undefined;
  const refs=run.refs;
  if(!Array.isArray(refs)||new Set(refs).size!==refs.length)return false;
  const drill=run.id==="topic";
  if(drill?run.timed||refs.length<8||refs.length>10:run.id!=="adaptive"||refs.length!==28)return false;
  const track=run.branch==="ict"?26:28;
  return refs.every((ref,i)=>{
    if(!Number.isInteger(ref)||ref<0||ref>=1500)return false;
    const slot=ref%30;
    if(i<mcCount(run))return slot<24;
    const common=slot===24||slot===25,selected=slot===track||slot===track+1;
    return drill?common||selected:i<26?common:selected;
  });
}
const time=(n:number)=>Number.isSafeInteger(n)&&n>=0&&n<8640000000000000;
function validRun(run:Run,finished:boolean){
  if(!run||typeof run.id!=="string"||!validSelection(run))return false;
  const count=run.refs?.length??28;
  const position=(value:number)=>Number.isInteger(value)&&value>=0&&value<count;
  return (run.branch==="ict"||run.branch==="cs")&&typeof run.timed==="boolean"
    &&time(run.start)&&position(run.index)
    &&(finished?run.end!==null&&time(run.end)&&run.end>=run.start&&run.end<=deadline(run):run.end===null)
    &&Array.isArray(run.flags)&&run.flags.every(position)&&new Set(run.flags).size===run.flags.length
    &&Array.isArray(run.answers)&&run.answers.length===offset(count,run)&&run.answers.every((a,i)=>a===null||
      Number.isInteger(a)&&a>=0&&a<(i<mcCount(run)?4:2));
}
export function readBook(text:string|null):Book{
  if(text===null)return {active:null,history:[]};
  const b=JSON.parse(text);
  if(!b||!(b.active===null||validRun(b.active,false))||!Array.isArray(b.history)
    ||b.history.length>12||!b.history.every((r:Run)=>validRun(r,true)))throw Error("Dữ liệu thi không hợp lệ.");
  return b;
}
export function questions(p:Paper,branch:Branch):(Choice|Case)[]{
  return [...p.mc,...p.common,...p[branch]];
}
export function offset(index:number,run?:Run){
  const mc=run?mcCount(run):24;
  return index<mc?index:mc+4*(index-mc);
}
export function filled(run:Run,index:number){
  return run.answers.slice(offset(index,run),offset(index+1,run)).filter(a=>a!==null).length;
}
export function numberOf(index:number,branch:Branch,run?:Run){
  if(run?.id==="topic")return index<8?"I · "+(index+1):"II · "+(index-7);
  if(index<24)return "I · "+(index+1);
  return "II · "+(index-23+(branch==="cs"&&index>=26?2:0));
}
export function grade(p:Paper,run:Run){
  if(p.id!==run.id)throw Error("Không khớp mã đề");
  const results=questions(p,run.branch).map((q,index)=>{
    const keys="items" in q?q.items.map(item=>Number(item.answer)):[q.answer];
    const correct=keys.filter((key,i)=>run.answers[offset(index,run)+i]===key).length;
    // Work in hundredths to keep the progressive scoring exact.
    const points=index<mcCount(run)?correct*25:[0,10,25,50,100][correct];
    return {index,topic:q.topic,keys,correct,blank:keys.length-filled(run,index),points};
  });
  const skills=(Object.keys(topics) as Topic[]).map(topic=>{
    const items=results.filter(r=>r.topic===topic);
    return {topic,total:items.reduce((s,r)=>s+r.keys.length,0),
      correct:items.reduce((s,r)=>s+r.correct,0),blank:items.reduce((s,r)=>s+r.blank,0)};
  }).filter(s=>s.total).sort((a,b)=>a.correct*b.total-b.correct*a.total||b.total-a.total);
  const mc=results.slice(0,mcCount(run)).reduce((sum,r)=>sum+r.points,0);
  const tf=results.slice(mcCount(run)).reduce((sum,r)=>sum+r.points,0);
  return {results,skills,mc,tf,total:mc+tf,blank:results.reduce((s,r)=>s+r.blank,0)};
}
