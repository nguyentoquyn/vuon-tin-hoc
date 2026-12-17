import {isBookPosition,shelfKey} from "./bookPosition.ts";
import {SIMULATION_SLUGS} from "./activity.ts";
import advanced from "../data/privacy-labs.json" with {type:"json"};
import {parseProfile} from "./game/storage.ts";
import {decodePins} from "./readingPins.ts";
import {decodeCards} from "./recallDeck.ts";
import {parseReview} from "./lessonSchedule.ts";
import {examPapers} from "./examPapers.ts";
import {isDraftKey} from "./practiceDrafts.ts";
import {isProjectKey,parseProject} from "./playProjects.ts";
import {webKey,validSites} from "./webProjects.ts";
import {queryKey,parseQueries} from "./sqlSaved.ts";
import {validLogic} from "./logicModel.ts";
import {validData} from "./dataModel.ts";
import {batchKey,parseBatches} from "./classResults.ts";
import {folioKey,parseFolio} from "./folioStore.ts";

import {examKey,readBook} from "./graduation.ts";
const keys=new Set([
  examKey,
  folioKey,
  batchKey,
  "vt-counter-v1",
  "vt-logic-1","vt-data-studio-1",
  queryKey,
  webKey,
  placementKey,
  "vt-quick-history","vt-daily-v1","vt-python-passed","vt-clinic-v1","vt-reading-code-v1","vt-recall-1","vt-exam-1",
  "vt-intro","vt-garden-water","vt-garden-lesson","tin-hoc-bookmarks","vt-reading-pins-v1",
  shelfKey,"vuon-tin-game-v1","vt-class-plan-1","vt-path:goal",
  ...SIMULATION_SLUGS.map(s=>"gallery:v1:"+s),
  ...[...SIMULATION_SLUGS,...advanced].map(s=>"recent:"+s)
]);
const known=(k:string)=>keys.has(k)||isDraftKey(k)||isProjectKey(k)||/^vt-path:(?:lesson|title|schedule|simulation|game):[a-z0-9-]{1,240}$/.test(k);
const reading="vt-reading";
const maxBytes=32*1024*1024;
type Entries=Record<string,string>;
function requireValid(value:unknown):asserts value {
  if(!value)throw new Error("Bản sao không hợp lệ.");
}
function snapshot(){
  const entries:Entries={};
  for(const k of Object.keys(localStorage)){
    if(!known(k))continue;
    const v=localStorage.getItem(k);
    if(v!==null)entries[k]=v;
  }
  const resume=sessionStorage.getItem(reading);
  if(resume!==null)entries[reading]=resume;
  return entries;
}

const slug=/^[a-z0-9-]{1,240}$/;
const internal=(path:unknown)=>typeof path==="string" && /^\/(?!\/)[^\\\s\u0000-\u001f]*$/.test(path);
const natural=(v:unknown)=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0;
function validate(key:string,text:string):string {
  if(key===examKey)return JSON.stringify(readBook(text));
  if(key===folioKey)return JSON.stringify(parseFolio(text));
  if(key===batchKey)return JSON.stringify(parseBatches(text));
  if(key==="vt-logic-1"||key==="vt-data-studio-1"){
    const data=JSON.parse(text);
    requireValid(key==="vt-logic-1"?validLogic(data):validData(data));
    return text;
  }
  if(key===queryKey)return JSON.stringify(parseQueries(text));
  if(isProjectKey(key))return JSON.stringify(parseProject(key,text));
  if(isDraftKey(key))requireValid(text.trim()&&text.length<=12000);
  else if(key===shelfKey)requireValid(isBookPosition(text));
  else if(key==="vt-path:goal")requireValid(slug.test(text));
  else if(key.startsWith("vt-path:title:"))requireValid(text.trim()&&text.length<=4000);
  else if(key.startsWith("vt-path:lesson:"))requireValid(text==="done"||text==="later");
  else if(key.startsWith("vt-path:schedule:"))requireValid(parseReview(text));
  else if(key.startsWith("vt-path:"))requireValid(text==="1");
  else if(key==="vt-intro")requireValid(text==="seen"||text==="hide");
  else if(key==="vt-garden-water")requireValid(/^\d{1,6}(,\d{1,6})*$/.test(text));
  else if(key.startsWith("recent:")||key==="vt-garden-lesson")requireValid(/^\d{1,16}$/.test(text));
  else if(key==="vt-class-plan-1")requireValid(text.startsWith("#v1&")&&text.length<=6000);
  else if(key==="vuon-tin-game-v1")requireValid(parseProfile(text));
  else {
    const data=JSON.parse(text);
    if(key===reading)requireValid(typeof data?.path==="string"&&/^\/bai-hoc\/[a-z0-9-]+\/?$/.test(data.path)
      &&Number.isInteger(data.grade)&&data.grade>=3&&data.grade<=12
      &&[data.title,data.label,data.section].every(s=>typeof s==="string"));
    else if(key==="vt-daily-v1")requireValid(natural(data?.day)&&natural(data.count)&&data.count<=3);
    else if(key==="vt-exam-1"){
      requireValid(Array.isArray(data?.records));
      for(const run of data.run==null?data.records:[data.run,...data.records]){
        const paper=examPapers.find(p=>p.id===run?.paper);
        requireValid(paper&&natural(run.index)&&paper.ids[run.index]&&natural(run.start)
          &&(run.end==null||natural(run.end))&&Array.isArray(run.attempts)&&Array.isArray(run.queue)
          &&paper.ids.every(id=>typeof run.code?.[id]==="string"&&typeof run.submitted?.[id]==="string"));
        for(const a of run.attempts)requireValid(a&&paper.ids.includes(a.id)&&Number.isFinite(a.seconds)
          &&natural(a.total)&&natural(a.passed)&&a.passed<=a.total&&(a.problem==null||typeof a.problem==="string"));
        // Never run queued Python merely because a backup was opened.
        run.queue=[];
        if(run===data.run && !run.end)run.imported=true;
      }
      return JSON.stringify(data);
    }else{
      requireValid(Array.isArray(data));
      if(key===webKey)requireValid(validSites(data));
      else if(key===placementKey)requireValid(validAnswers(data));
      else if(key==="vt-reading-pins-v1")requireValid(decodePins(text).length===data.length);
      else if(key==="vt-recall-1"){
        const cards=decodeCards(text);
        requireValid(cards.length===data.length&&cards.every(c=>!c.href||internal(c.href)));
        return JSON.stringify(cards);
      }else if(key==="vt-python-passed"||key==="vt-clinic-v1"||key==="vt-reading-code-v1"||key==="vt-counter-v1")requireValid(data.every(v=>typeof v==="string"&&slug.test(v)));
      else if(key.startsWith("gallery:v1:"))requireValid(data.length<=8&&data.every(v=>typeof v==="string"));
      else requireValid(data.every(internal));
    }
  }
  return text;
}

// Detect accidental truncation or edits, not authenticity.
function checksum(data:Entries){
  let sum=2166136261;
  const json=JSON.stringify(data);
  for(let i=0;i<json.length;i++)sum=Math.imul(sum^json.charCodeAt(i),16777619);
  return (sum>>>0).toString(16);
}
function parse(text:string){
  let unsupported=false;
  try{
    requireValid(text.length<=maxBytes && new TextEncoder().encode(text).length<=maxBytes);
    const file=JSON.parse(text);
    const data=file?.data;
    unsupported=file?.format==="vuon-tin" && file.version!==1;
    requireValid(file?.format==="vuon-tin"&&file.version===1&&data&&typeof data==="object"&&!Array.isArray(data));
    requireValid(Object.keys(data).length&&file.checksum===checksum(data));
    const entries:Entries={};
    for(const [key,value] of Object.entries(data)){
      requireValid((key===reading||known(key))&&typeof value==="string");
      entries[key]=validate(key,value);
    }
    return entries;
  }catch{
    if(unsupported)throw new Error("Phiên bản sao lưu không được hỗ trợ. Hãy chọn bản Vườn Tin Học phiên bản 1.");
    throw new Error("Tệp không đúng định dạng sao lưu Vườn Tin Học, bị thay đổi hoặc chứa dữ liệu không hợp lệ.");
  }
}
export function exportBackup():string {
  const data=snapshot();
  if(!Object.keys(data).length)throw new Error("Chưa có dữ liệu học tập trên thiết bị này.");
  const text=JSON.stringify({format:"vuon-tin",version:1,createdAt:new Date().toISOString(),data,checksum:checksum(data)});
  parse(text);
  return text;
}
export function inspectBackup(text:string):number {
  return Object.keys(parse(text)).length;
}
function group(key:string){
  if(key===examKey||key==="vt-exam-1")return "Thi thử";
  if(key===batchKey||key==="vt-class-plan-1")return "Lớp học";
  if(key==="vt-recall-1"||key==="vt-reading-pins-v1"||key==="tin-hoc-bookmarks")return "Ôn tập và đánh dấu";
  if(isProjectKey(key)||isDraftKey(key)||[folioKey,webKey,queryKey,"vt-logic-1","vt-data-studio-1"].includes(key))return "Dự án và bản nháp";
  if(key.startsWith("vt-garden")||key==="vuon-tin-game-v1"||key==="vt-daily-v1")return "Game và vườn cây";
  return "Tiến độ và lịch sử";
}
export function previewBackup(text:string){
  const after=parse(text),before=snapshot();
  const changes=new Map<string,{added:number;changed:number;removed:number}>();
  for(const key of new Set([...Object.keys(before),...Object.keys(after)])){
    if(before[key]===after[key])continue;
    const name=group(key);
    const totals=changes.get(name)??{added:0,changed:0,removed:0};
    if(!Object.hasOwn(before,key))totals.added++;
    else if(!Object.hasOwn(after,key))totals.removed++;
    else totals.changed++;
    changes.set(name,totals);
  }
  const lines=["Bản sao v1 · "+Object.keys(after).length+" mục dữ liệu hợp lệ"];
  for(const [name,{added,changed,removed}] of changes){
    const parts=[added&&"thêm "+added,changed&&"thay "+changed,removed&&"xóa "+removed].filter(Boolean);
    lines.push(name+" · "+parts.join(", "));
  }
  if(!changes.size)lines.push("Dữ liệu trùng với bản trên máy.");
  return {summary:lines.join("\n"),revision:checksum(before)};
}
function replace(before:Entries,after:Entries){
  const store=(key:string)=>key===reading?sessionStorage:localStorage;
  for(const key of Object.keys(before))if(!Object.hasOwn(after,key))store(key).removeItem(key);
  // Free space before growing other entries near the storage quota.
  const delta=(key:string)=>after[key].length-(before[key]?.length??0);
  for(const key of Object.keys(after).sort((a,b)=>delta(a)-delta(b))){
    if(before[key]!==after[key])store(key).setItem(key,after[key]);
  }
}
export function restoreBackup(text:string,revision?:string):void {
  const entries=parse(text);
  const original=snapshot();
  if(revision!==undefined&&checksum(original)!==revision)throw new Error("Dữ liệu trên máy đã thay đổi. Chọn lại tệp để xem trước.");
  try {replace(original,entries)}
  catch {
    try {replace(snapshot(),original)}
    catch {throw new Error("Không thể hoàn tác đầy đủ. Hãy kiểm tra dung lượng và quyền lưu của trình duyệt.")}
    throw new Error("Chưa khôi phục được. Đã giữ dữ liệu cũ. Hãy kiểm tra dung lượng và quyền lưu.");
  }
}
import {placementKey,validAnswers} from "./placement.ts";
