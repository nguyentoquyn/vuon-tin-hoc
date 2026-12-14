import type {Card} from "./recallDeck.ts";
import {focusTopic,weeklyReport} from "./weeklyReport.ts";

// Count manual difficulties on distinct local days, independently of the
// latest automatically recorded error from a game, lesson or submission.
function evidence(card:Card,today:number) {
  const days=new Set((card.reviews??[]).filter(d=>d<0 && -d<=today && -d>today-7));
  const topic=focusTopic(card);
  const source=card.source??"lesson";
  const activity=source==="lesson" ? [card.slug,card.question]
    : [card.href?.split("&tu-viet=")[0] || source+"-"+card.slug];
  return {card,topic,source,activity:JSON.stringify(activity),misses:days.size,
    overdue:today-(card.schedule?.due??today),unresolved:card.schedule?.stage===0};
}

export function pickDaily(cards:Card[],today:number):{card:Card;reason:string}[] {
  const rows=cards.map(card=>evidence(card,today));
  const lastWeek=new Map(weeklyReport(cards,today).topics.map(t=>[t.topic,t]));
  const weak=new Map<string,Set<string>>();
  for(const row of rows) {
    if(!row.misses && !row.unresolved) continue;
    if(!weak.has(row.topic)) weak.set(row.topic,new Set());
    weak.get(row.topic)!.add(row.activity);
  }
  const choices=rows.filter(r=>r.overdue>=0).map(row=>{
    const {topic,misses,overdue,unresolved}=row;
    const related=weak.get(topic)?.size??0;
    const history=lastWeek.get(topic);
    const bonus=history?.missed ? 2*history.missed/(history.remembered+history.missed) : 0;
    const reason=misses ? "Bạn chọn “Chưa nhớ” "+misses+" ngày trong 7 ngày qua."
      : overdue ? "Câu này đã quá lịch ôn "+overdue+" ngày."
      : bonus ? "Tuần trước bạn còn gặp khó ở phần "+topic+"."
      : related>=2 ? "Có "+related+" câu cần củng cố trong phần "+topic+"."
      : unresolved ? "Bạn đã lưu câu này để thử lại. Hãy nhớ cách làm trước khi xem gợi ý."
      : "Đến lượt ôn lại phần "+topic+" hôm nay.";
    // Cap the topic bonus so a large topic cannot crowd out older cards.
    // Overdue days stay uncapped so a neglected card eventually comes first.
    const score=overdue+4*misses+Number(unresolved)*2+Math.min(3,related)+bonus;
    return {...row,score,reason};
  });
  const batch:{card:Card;reason:string}[]=[];
  const taken=new Set<string>();
  while(batch.length<5) {
    let best:typeof choices[number]|undefined;
    for(const row of choices) {
      if(taken.has(row.activity)) continue;
      if(!best || row.score>best.score || (row.score===best.score && row.overdue>best.overdue)) best=row;
    }
    if(!best) break;
    batch.push({card:best.card,reason:best.reason});
    taken.add(best.activity);
    for(const row of choices) {
      if(row.topic===best.topic) row.score-=4;
      if(row.source===best.source) row.score-=2;
    }
  }
  return batch;
}
