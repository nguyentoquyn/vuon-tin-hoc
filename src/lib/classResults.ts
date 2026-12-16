import {decodePlan,encodePlan,type ClassItem} from "./classPlan.ts";

export type Submission={alias:string,answers:number[],done:boolean[],assignment:string};
export type Batch={plan:string,entries:Submission[]};
export const batchKey="vt-class-batches-1";

// Only identifies matching assignments. Offline reports do not authenticate students.
export function assignmentId(plan:string){
  let a=2166136261,b=5381;
  for(const ch of plan){
    a=Math.imul(a^ch.charCodeAt(0),16777619);
    b=Math.imul(b,33)^ch.charCodeAt(0);
  }
  return "VT1-"+(a>>>0).toString(36)+"-"+(b>>>0).toString(36);
}
export function submission(value:unknown,plan:string):Submission{
  const s=value as Submission;
  const data=new URLSearchParams(plan.slice(4));
  if(s?.assignment!==assignmentId(plan))throw Error("Sai đợt giao");
  if(typeof s.alias!=="string"||!/^([\p{L}\p{N}])[\p{L}\p{M}\p{N} _.-]{0,31}$/u.test(s.alias)||s.alias!==s.alias.trim()
    ||!Array.isArray(s.answers)||s.answers.length!==data.getAll("cau").length||!s.answers.every(n=>Number.isInteger(n)&&n>=0&&n<4)
    ||!Array.isArray(s.done)||s.done.length!==data.getAll("buoc").length||!s.done.every(b=>typeof b==="boolean"))
    throw Error("Bài nộp không hợp lệ");
  return {assignment:s.assignment,alias:s.alias,answers:s.answers,done:s.done};
}
export const aliasKey=(s:string)=>s.normalize("NFC").toLowerCase();
export function parseBatches(raw:string):Batch[]{
  const data=JSON.parse(raw);
  if(!Array.isArray(data)||new Set(data.map(b=>b?.plan)).size!==data.length)throw Error("Kho lớp không hợp lệ");
  return data.map(b=>{
    if(typeof b?.plan!=="string"||b.plan.length>6000||!Array.isArray(b.entries))throw Error("Đợt giao không hợp lệ");
    const map=new Map<string,ClassItem>();
    for(const step of new URLSearchParams(b.plan.slice(4)).getAll("buoc")){
      const id=step.split(".")[0];
      map.set(id,{id,title:"",url:"",kind:"",grades:[]});
    }
    const decoded=decodePlan(b.plan,map);
    if(!decoded?.quiz?.length||encodePlan(decoded)!==b.plan)throw Error("Phiếu không hợp lệ");
    const entries:Submission[]=b.entries.map((s:unknown)=>submission(s,b.plan));
    if(new Set(entries.map(s=>aliasKey(s.alias))).size!==entries.length)throw Error("Trùng mã học sinh");
    return {plan:b.plan,entries};
  });
}
