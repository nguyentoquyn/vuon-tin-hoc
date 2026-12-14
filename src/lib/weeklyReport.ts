import type {Card} from "./recallDeck.ts";

export function focusTopic(card:Card):string {
  return card.topic?.trim() || card.title.trim() || card.slug;
}

export type TopicReport = {
  topic:string;
  remembered:number;
  missed:number;
  previousRemembered:number;
  previousMissed:number;
};

export function weeklyReport(cards:Card[],today:number) {
  // Local day 0 is Thursday. End on the Sunday before this week's Monday.
  const end=today-(today+3)%7-1;
  const start=end-6;
  const active=new Set<number>();
  const groups=new Map<string,TopicReport>();
  for(const card of cards) {
    if(!card.reviews?.length) continue;
    const topic=focusTopic(card);
    const row=groups.get(topic)??{topic,remembered:0,missed:0,previousRemembered:0,previousMissed:0};
    // A malformed duplicate must not count twice. Use the same rule as recallWeek.
    const reviews=new Set(card.reviews);
    for(const signed of reviews) {
      const day=Math.abs(signed);
      if(day<start-7 || day>end || (signed>0 && reviews.has(-day))) continue;
      if(day<start) {
        if(signed<0) row.previousMissed++;
        else row.previousRemembered++;
      } else {
        active.add(day);
        if(signed<0) row.missed++;
        else row.remembered++;
      }
    }
    groups.set(topic,row);
  }
  const topics=[...groups.values()].filter(r=>r.remembered+r.missed>0)
    .sort((a,b)=>b.missed-a.missed || (a.missed?a.remembered-b.remembered:b.remembered-a.remembered)
      || a.topic.localeCompare(b.topic,"vi"));
  return {start,end,topics,activeDays:active.size};
}
