import {dayIndex} from "./lessonSchedule.ts";
import {scheduleAfter,validSchedule,type Schedule} from "./recallSchedule.ts";

export const recallKey = "vt-recall-1";
export const sources = {lesson:"Bài học",game:"Game",python:"Luyện Python",hsg:"Thi HSG",icpc:"Thi ICPC"};
export type Source = keyof typeof sources;
export type Card = {slug:string; title:string; question:string; answer:string; origin?:string; source?:Source; href?:string; schedule?:Schedule; reviews?:number[]; topic?:string; lesson?:string; daily?:{day:number;order:number;reason:string;done:boolean}};
type Action = "miss"|"remember"|"later"|"solved"|"remove";
export const limit = 80;
// On Sunday we still need both completed weeks and the current seven days.
const reviewWindow = 21;

export function destination(card:Card) {
  return (card.source??"lesson")==="lesson" ? "/bai-hoc/"+card.slug+"/#"+encodeURIComponent(card.origin||"lesson-review") : card.href!;
}

function valid(card:Card) {
  if(!card || typeof card.slug!=="string" || !/^[a-z0-9-]{1,240}$/.test(card.slug)
    || ![card.title,card.question,card.answer].every(s=>typeof s==="string" && s.trim() && s.length<=4000)) return false;
  if(card.source===undefined || card.source==="lesson") return true;
  if(typeof card.source!=="string" || !Object.hasOwn(sources,card.source) ||
    typeof card.href!=="string" || card.href.length>800) return false;
  return card.source==="game" ? /^\/(?:game|tro-choi)\/(?:[a-z0-9-]+\/)*(?:[?#][^\s\\]*)?$/.test(card.href)
    : /^\/luyen-python\/\?bai=[a-z0-9-]+(?:&tu-viet=1)?$/.test(card.href);
}

export function decodeCards(value:string|null):Card[] {
  try {
    const rows=JSON.parse(value||"[]");
    if(!Array.isArray(rows)) return [];
    const cards:Card[]=rows.filter(valid).slice(-limit);
    // Keep pre-scheduler cards and recover individual broken dates as due now.
    for(const card of cards) {
      if((card.source??"lesson")!=="lesson" || typeof card.origin!=="string" || !card.origin.trim() ||
        card.origin.length>1000 || /[\uD800-\uDFFF]/u.test(card.origin)) delete card.origin;
      if(typeof card.topic!=="string" || card.topic.length>160) delete card.topic;
      if(typeof card.lesson!=="string" || !/^[a-z0-9-]{1,240}$/.test(card.lesson)) delete card.lesson;
      const d=card.daily;
      if(!d || !Number.isInteger(d.day) || !Number.isInteger(d.order) || d.order<0 || d.order>=5 ||
        typeof d.done!=="boolean" || typeof d.reason!=="string" || d.reason.length>500) delete card.daily;
      if(!validSchedule(card.schedule)) delete card.schedule;
      if(!Array.isArray(card.reviews) || card.reviews.length>reviewWindow ||
        !card.reviews.every(d=>Number.isInteger(d) && Math.abs(d)<=100000)) delete card.reviews;
    }
    return cards;
  } catch {return []}
}

export function updateCards(rows:Card[], card:Card, action:Action,today=dayIndex(new Date()),manual=false) {
  if(!valid(card)) return rows;
  const source=card.source??"lesson";
  const same=(item:Card)=>{
    if(action==="solved" && source==="python" && (item.source==="hsg" || item.source==="icpc"))
      return item.href?.split("&")[0]==="/luyen-python/?bai="+card.slug;
    return (item.source??"lesson")===source && item.slug===card.slug &&
      (source!=="lesson" || (item.question===card.question && item.origin===card.origin));
  };
  if(action!=="miss" && !rows.some(same)) return rows;
  if(action==="remove") return rows.filter(item=>!same(item));
  if(action==="miss") {
    const rest=rows.filter(item=>!same(item));
    if(rest.length>=limit) {
      // Prefer retiring a well-known card over losing an unresolved mistake.
      const oldest=rest.reduce((best,item,i)=>!item.origin &&
        (best<0 || (item.schedule?.stage??0)>(rest[best].schedule?.stage??0))?i:best,-1);
      if(oldest<0)return rows;
      rest.splice(oldest,1);
    }
    const previous=rows.find(same);
    const reviews=previous?.reviews;
    const daily=previous?.daily;
    return [...rest,{...card,...(reviews?{reviews}:{}),...(daily?.day===today?{daily}:{}),schedule:scheduleAfter(undefined,"miss",today)}];
  }
  const rating=action==="solved"?"remember":action;
  return rows.map(item=>{
    if(!same(item)) return item;
    const updated={...item,schedule:scheduleAfter(item.schedule,rating,today)};
    if(item.daily?.day===today) updated.daily={...item.daily,done:true};
    if(manual) {
      // One result per local day. A negative day records a difficult recall.
      const days=(item.reviews??[]).filter(d=>Math.abs(d)>today-reviewWindow && Math.abs(d)<today);
      updated.reviews=[...new Set(days.map(Math.abs))].map(d=>days.includes(-d)?-d:d);
      updated.reviews.push(rating==="later"?-today:today);
    }
    return updated;
  });
}

export function recallWeek(cards:Card[],today:number) {
  const days=Array.from({length:7},(_,i)=>({day:today-6+i,count:0}));
  const hard:{card:Card;misses:number}[]=[];
  for(const card of cards) {
    let misses=0;
    for(const day of days) {
      if(card.reviews?.includes(-day.day)) misses++;
      else if(!card.reviews?.includes(day.day)) continue;
      day.count++;
    }
    if(misses && !card.schedule?.stage) hard.push({card,misses});
  }
  return {days,hard:hard.sort((a,b)=>b.misses-a.misses)};
}

export function dueCards(cards:Card[],today:number) {
  return cards.filter(c=>!c.schedule || c.schedule.due<=today);
}

// Session identity only. Keep the underlying cards and review histories separate.
export function recallIdentity(card:Card):string {
  if(!card.source||card.source==="lesson")
    return JSON.stringify(["lesson",card.slug,card.origin??"",card.question]);
  if(card.href?.startsWith("/luyen-python/?")){
    const id=new URLSearchParams(card.href.split("?")[1].split("#")[0]).get("bai");
    if(id)return JSON.stringify(["python",id]);
  }
  return JSON.stringify(["activity",card.href||[card.source,card.slug]]);
}

// Prioritize overdue cards within each source and rotate between sources.
export function recallBatch(cards:Card[],filter:Source|"",today=dayIndex(new Date()),all=false,distinct=false) {
  const groups=new Map<Source,Card[]>();
  const seen=new Set<string>();
  const ordered=(all?[...cards]:dueCards(cards,today)).reverse();
  ordered.sort((a,b)=>(a.schedule?.due??today)-(b.schedule?.due??today));
  for(const card of ordered) {
    const key=card.source??"lesson";
    if(filter && key!==filter) continue;
    if(distinct){
      const identity=recallIdentity(card);
      if(seen.has(identity))continue;
      seen.add(identity);
    }
    if(!groups.has(key)) groups.set(key,[]);
    groups.get(key)!.push(card);
  }
  const batch:Card[]=[];
  while(groups.size && batch.length<5) {
    for(const [key,queue] of groups) {
      batch.push(queue.shift()!);
      if(!queue.length) groups.delete(key);
      if(batch.length===5) break;
    }
  }
  return batch;
}

export function readCards() {
  try {return decodeCards(localStorage.getItem(recallKey))}
  catch {return []}
}
export function recordCard(card:Card, action:Action,manual=false) {
  try {
    if(!valid(card)) return false;
    const rows=decodeCards(localStorage.getItem(recallKey));
    const next=updateCards(rows,card,action,dayIndex(new Date()),manual);
    if(action==="miss" && next===rows)return false;
    if(next!==rows) {
      if(next.length) localStorage.setItem(recallKey,JSON.stringify(next));
      else localStorage.removeItem(recallKey);
      if(card.origin && action==="remove")window.dispatchEvent(new Event("vt-pin-cards-change"));
    }
    return true;
  } catch {return false}
}
