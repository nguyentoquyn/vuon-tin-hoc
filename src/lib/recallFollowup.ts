import type {Card} from "./recallDeck.ts";
import {recallLessons} from "./recallLessons.ts";
import {recallSimulations,simulationByLesson} from "./recallSimulations.ts";
import {recallGames,gameByLesson,machineTopics} from "./recallGames.ts";
import {offlineLinks} from "./recallOffline.ts";

type Link=[string,string];
type Suggestion={topic:string;card:Card;misses:number;weak:boolean;links:{kind:string;href:string;title:string}[]};

export function suggestions(cards:Card[],today:number) {
  const groups=new Map<string,Suggestion>();
  for(const card of cards) {
    const original=!card.source || card.source==="lesson";
    const raw=card.topic || card.title;
    const topic=machineTopics[raw] || raw;
    const misses=(card.reviews??[]).filter(d=>d<0 && -d>today-7 && -d<=today).length;
    const weak=!!card.reviews?.includes(-today);
    const prior=groups.get(topic);
    if(prior && (Number(prior.weak)*10+prior.misses >= Number(weak)*10+misses)) continue;
    const lesson=Object.hasOwn(recallLessons,raw)?recallLessons[raw]:undefined;
    const slug=original?card.slug:card.lesson || lesson?.[0] || "";
    const links:Suggestion["links"]=[];
    function add(kind:string,pair?:Link) {
      if(pair) links.push({kind,href:pair[0],title:pair[1]});
    }
    if(slug) add("Bài học",["/bai-hoc/"+slug+"/",original?card.title:lesson?.[0]===slug?lesson[1]:"Ôn kiến thức của bài "+card.title]);
    add("Mô phỏng",simulationByLesson[slug] || recallSimulations[raw] || recallSimulations[topic]);
    add("Game",card.source==="game" && card.href ? [card.href,card.title] : gameByLesson[slug] || recallGames[raw] || recallGames[topic]);
    groups.set(topic,{topic,card,weak,misses,links});
  }
  const sorted=[...groups.values()].sort((a,b)=>Number(b.weak)-Number(a.weak)||b.misses-a.misses);
  const weak=sorted.filter(g=>g.weak);
  return weak.length?weak:sorted.slice(0,1);
}

export async function followup(cards:Card[],today:number,retry:(card:Card)=>void) {
  const groups=suggestions(cards,today);
  const box=document.createDocumentFragment();
  if(!groups.length) return box;
  const offline=!navigator.onLine;
  const ready=offline ? await offlineLinks(groups.flatMap(g=>g.links.map(l=>l.href))).catch(()=>new Set<string>()) : undefined;
  const heading=document.createElement("h4");
  heading.textContent=groups[0].weak?"Bíp gợi ý cho phần còn vướng":"Bíp gợi ý luyện thêm";
  box.append(heading);
  for(const {topic,card,weak,misses,links} of groups) {
    const item=document.createElement("section");
    const title=document.createElement("strong");
    title.textContent=topic;
    const note=document.createElement("p");
    note.textContent=weak?"Bạn chọn “Chưa nhớ” ở "+card.title+(misses>1?" trong "+misses+" ngày qua.":".")
      :"Bạn đã nhớ câu này. Thử áp dụng kiến thức vào một ví dụ khác.";
    item.append(title,note);
    for(const {kind,title,href} of links) {
      const saved=!ready || ready.has(href);
      const el=document.createElement(saved?"a":"span");
      if(el instanceof HTMLAnchorElement) el.href=href;
      el.dataset.kind=kind;
      const label=document.createElement("b");
      label.textContent=kind;
      el.append(label,title+(saved?" →":" · Cần mạng"));
      item.append(el);
    }
    const button=document.createElement("button");
    button.textContent="Ôn lại thẻ";
    button.setAttribute("aria-label","Ôn lại thẻ · "+card.title);
    button.onclick=()=>retry(card);
    item.append(button);
    box.append(item);
  }
  return box;
}
