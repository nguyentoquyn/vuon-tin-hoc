import type {Card} from "./recallDeck.ts";
import {weeklyPlan} from "./weeklyPlan.ts";
import {renderWeeklyReport} from "./renderWeeklyReport.ts";
import {weeklyReport} from "./weeklyReport.ts";

export function renderWeeklyPlan(root:HTMLElement,rows:Card[],today:number) {
  let days:ReturnType<typeof weeklyPlan>;
  const find=<T extends HTMLElement=HTMLElement>(s:string)=>root.querySelector<T>(s)!;
  const tabs=find("[data-days]");
  renderWeeklyReport(find("[data-report-slot]"),rows,today);
  const current=find("[data-from-today]");
  const upcoming=find("[data-next-week]");
  const progress=find<HTMLProgressElement>("[data-day-progress]");
  const action=find<HTMLButtonElement>("[data-day-action]");
  const format=new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"numeric",month:"numeric",timeZone:"UTC"});
  function select(i:number) {
    const {cards,done,remaining,topics,day}=days[i];
    const date=format.format(day*86400000);
    const n=cards.length;
    const preview=day!==today;
    for(const [j,tab] of [...tabs.children].entries()) tab.setAttribute("aria-pressed",String(i===j));
    find("[data-day-title]").textContent=(preview?date:"Hôm nay")+" · "+
      (n?(preview?"Dự kiến "+n:done+"/"+n)+" câu":"Ngày nghỉ");
    progress.hidden=preview || !n;
    progress.max=Math.max(1,n);
    progress.value=done;
    action.hidden=preview || !remaining;
    action.textContent=done?"Tiếp tục phiên ôn":"Ôn cùng Bíp";
    const note=find("[data-day-note]");
    const question=find("[data-next-question]");
    question.hidden=true;
    question.textContent="";
    if(!n) note.textContent="Không có thẻ đến hạn. Bạn có thể nghỉ hoặc ôn thêm nếu muốn.";
    else if(!remaining) note.textContent="Bạn đã hoàn thành phiên hôm nay. Bíp đã cập nhật các ngày tiếp theo.";
    else {
      const next=cards.find(c=>c.daily?.day!==day || !c.daily.done);
      if(!preview && next) {
        // Keep personal excerpts inside the active session on shared devices.
        const prompt=next.origin ? "Thẻ từ ghi chú của bạn" : next.question.trim().replace(/\s+/g," ");
        const chars=Array.from(prompt);
        question.textContent=chars.length>125 ? chars.slice(0,124).join("")+"…" : prompt;
        question.hidden=false;
      }
      const difficult=next?.reviews?.filter(d=>d<0 && -d>today-7 && -d<=today).length;
      const tip=difficult?"Bạn từng chọn “Chưa nhớ” "+difficult+" ngày trong tuần qua. Hãy thử giải thích lại bằng lời của mình."
        :next?.schedule?.stage?"Tự nhắc lại cách làm trước khi lật thẻ.":"Thử lại câu từng làm sai và kiểm tra từng bước.";
      note.textContent=(preview?"Ưu tiên ":done?"Tiếp theo · ":"Bắt đầu với ")+topics[0]+". "+tip;
    }
    const list=find("[data-day-topics]");
    list.replaceChildren();
    for(const topic of topics){
      const tag=document.createElement("span");
      tag.textContent=topic;
      list.append(tag);
    }
  }
  function range(next:boolean) {
    days=weeklyPlan(rows,today,next);
    current.setAttribute("aria-pressed",String(!next));
    upcoming.setAttribute("aria-pressed",String(next));
    const outlook=find("[data-outlook]");
    outlook.hidden=!next;
    if(next) {
      const due=new Set(days.flatMap(d=>d.topics));
      const focus=weeklyReport(rows,today).topics.find(t=>t.missed && due.has(t.topic));
      const count=days.filter(d=>d.remaining).length;
      outlook.textContent=count ? count+" ngày ôn · "+days.reduce((n,d)=>n+d.remaining,0)+" lượt thẻ."+
        (focus?" Bíp gợi ý tập trung vào "+focus.topic+" vì tuần trước bạn còn chọn “Chưa nhớ” ở phần này.":"")
        :"Tuần tới chưa có thẻ đến hạn. Bíp sẽ cập nhật khi bạn ôn thêm.";
    }
    tabs.replaceChildren();
    const peak=Math.max(1,...days.map(d=>d.cards.length));
    days.forEach(({day,cards},i)=>{
      const date=new Date(day*86400000);
      const button=document.createElement("button");
      button.type="button";
      button.dataset.rest=String(!cards.length);
      if(day===today)button.setAttribute("aria-current","date");
      const name=document.createElement("span");
      name.textContent=day!==today?date.getUTCDate()+"/"+(date.getUTCMonth()+1):"Hôm nay";
      const suffix=document.createElement("span");
      suffix.className="day-description";
      suffix.textContent=" câu · "+format.format(date);
      const count=document.createElement("strong");
      count.textContent=String(cards.length);
      const bar=document.createElement("span");
      bar.className="load";
      bar.setAttribute("aria-hidden","true");
      bar.style.setProperty("--load",100*cards.length/peak+"%");
      button.append(name,bar,count,suffix);
      button.onclick=()=>select(i);
      tabs.append(button);
    });
    select(0);
  }
  current.onclick=()=>range(false);
  upcoming.onclick=()=>range(true);
  range(false);
}
