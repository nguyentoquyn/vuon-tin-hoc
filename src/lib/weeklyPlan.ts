import {pickDaily} from "./dailyPicker.ts";
import {dailySession} from "./dailySession.ts";
import {scheduleAfter} from "./recallSchedule.ts";
import type {Card} from "./recallDeck.ts";

import {focusTopic} from "./weeklyReport.ts";
export {focusTopic};

export type PlanDay = {
  day:number;
  topics:string[];
  cards:Card[];
  done:number;
  remaining:number;
};

// Freeze only today's real session. Project successful recalls on private
// copies; never write forecasts into a learner's schedule or review history.
export function weeklyPlan(cards:Card[],today:number,nextWeek=false):PlanDay[] {
  const start=nextWeek ? today+7-(today+3)%7 : today;
  const session=dailySession(cards,today);
  let projected=cards;
  const week:PlanDay[]=[];
  for(let day=today;day<start+7;day++) {
    const picks=day===today ? session.picks : pickDaily(projected,day);
    const pending=day===today ? session.pending : picks;
    const planned=picks.map(p=>p.card);
    const active=new Set(pending.map(p=>p.card));
    if(day>=start) week.push({
      day,
      topics:[...new Set([...active,...planned].map(focusTopic))],
      cards:planned,
      done:planned.length-pending.length,
      remaining:pending.length
    });
    projected=projected.map(card=>active.has(card)
      ? {...card,schedule:scheduleAfter(card.schedule,"remember",day)}
      : card);
  }
  return week;
}
