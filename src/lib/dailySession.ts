import {pickDaily} from "./dailyPicker.ts";
import {recallIdentity,type Card} from "./recallDeck.ts";

// Before the first click recompute the suggestion as new mistakes arrive.
// Once started the assignments live on the cards, alongside their schedule.
export function dailySession(rows:Card[],day:number) {
  const assigned=rows.filter(c=>c.daily?.day===day).sort((a,b)=>a.daily!.order-b.daily!.order);
  // Older sessions may contain a practice task and its exam counterpart.
  // Preserve the first slot, but respect completion through either source.
  const unique=new Map<string,Card>();
  for(const card of assigned){
    const key=recallIdentity(card);
    if(!unique.has(key)||card.daily!.done)unique.set(key,card);
  }
  const picks=assigned.length
    ? [...unique.values()].slice(0,5).map(card=>({card,reason:card.daily!.reason}))
    : pickDaily(rows,day);
  const pending=picks.filter(({card})=>!(card.daily?.day===day && card.daily.done) &&
    (!card.schedule || card.schedule.due<=day));
  const next=pending[0]?.card;
  return {picks,pending,daily:picks.length,completed:picks.length-pending.length,
    focus:next?.topic || next?.title || ""};
}
export function assignDaily(rows:Card[],day:number) {
  if(rows.some(c=>c.daily?.day===day)) return rows;
  const picks=pickDaily(rows,day);
  return rows.map(card=>{
    const order=picks.findIndex(p=>p.card===card);
    return order<0?card:{...card,daily:{day,order,done:false,reason:picks[order].reason}};
  });
}
