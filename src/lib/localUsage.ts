// Explicitly local, opt-in. Never keep paths, free text, student work or identifiers.
export const usageKey="vt-usage-1";
export const usageEvents=["page","intro-start","intro-finish","arena-pass","arena-miss",
  "sample-open","present","share-copy","feedback-export"] as const;
export type UsageEvent=typeof usageEvents[number];
export type Day={day:number, counts:Partial<Record<UsageEvent,number>>};
export function todayIndex(date=new Date()){
  return Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
}
export function readUsage(raw:string|null,today=todayIndex()):Day[]|null{
  if(raw===null||raw.length>10000)return null;
  try{
    const rows:Day[]=JSON.parse(raw);
    if(!Array.isArray(rows)||rows.length>28)return null;
    let last=-1;
    for(const row of rows){
      if(!Number.isSafeInteger(row.day)||row.day<=last||row.day>today||
        !row.counts||typeof row.counts!=="object"||Array.isArray(row.counts))return null;
      last=row.day;
      for(const [key,value] of Object.entries(row.counts))
        if(!usageEvents.includes(key as UsageEvent)||!Number.isSafeInteger(value)||value<1||value>99999)return null;
    }
    return rows.filter(row=>today-row.day<28).map(({day,counts})=>({day,counts}));
  }catch{return null}
}
export function recordUse(event:unknown){
  if(typeof event!=="string"||!usageEvents.includes(event as UsageEvent))return;
  const key=event as UsageEvent;
  try{
    const day=todayIndex();
    const rows=readUsage(localStorage.getItem(usageKey),day);
    if(!rows)return;
    if(rows.at(-1)?.day!==day)rows.push({day,counts:{}});
    const counts=rows.at(-1)!.counts;
    counts[key]=Math.min(99999,(counts[key]??0)+1);
    localStorage.setItem(usageKey,JSON.stringify(rows));
  }catch{/* Full or blocked storage must not interrupt a lesson. */}
}
export function usageSummary(rows:Day[]){
  const total=(key:UsageEvent)=>rows.reduce((sum,r)=>sum+(r.counts[key]??0),0);
  return {
    "Ngày có hoạt động":rows.length,
    "Lượt mở trang":total("page"),
    "Lượt bắt đầu xếp mầm":total("intro-start"),
    "Lượt hoàn thành xếp mầm":total("intro-finish"),
    "Lượt nộp Đấu trường":total("arena-pass")+total("arena-miss"),
    "Lượt nộp đúng":total("arena-pass"),
    "Lượt mở mẫu trong trình soạn":total("sample-open"),
    "Lượt chiếu nhiệm vụ":total("present"),
    "Lượt sao chép liên kết chia sẻ":total("share-copy"),
    "Lượt xuất phản hồi":total("feedback-export")
  };
}
