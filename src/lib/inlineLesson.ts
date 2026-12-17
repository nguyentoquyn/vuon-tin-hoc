import {mountAlgorithm,algorithmSlugs} from "./inlineAlgorithm";
import {mountPython,pythonSlugs} from "./inlinePython";
import {mountArrange,arrangeSlugs} from "./inlineArrange";
import {mountRecall,recallLine} from "./inlineRecall";
import {miniModel} from "./inlineModels";
import "../styles/inline-lesson.css";

type Activity={label:string;mount:(host:HTMLElement)=>void};
function choose(slug:string):Activity|null{
  if(pythonSlugs.includes(slug))return {label:"Thử với Python",mount:host=>mountPython(host,slug)};
  if(arrangeSlugs.includes(slug))return {label:"Ghép cho đúng",mount:host=>mountArrange(host,slug)};
  if(algorithmSlugs.includes(slug))return {label:"Thử thuật toán",mount:host=>mountAlgorithm(host,slug)};
  return miniModel(slug);
}
const exercise=/^(?:luyện tập|bài luyện|tự luyện|tự kiểm tra|thực hành|dừng lại|bài tập|gợi ý đáp án|đáp án|lời giải|tự rà soát|nhiệm vụ luyện tập)/i;

import {reactBip} from "./bip.ts";
export function inlineLesson(article:HTMLElement){
  const slug=article.dataset.lessonId;
  if(!slug||article.querySelector("#thu-cung-bip"))return;
  const sections=Array.from(article.querySelectorAll<HTMLElement>(":scope > h2"));
  if(sections.length<2)return;
  const title=(h:Element)=>h.textContent?.trim()??"";
  const stop=sections.find((h,i)=>i>0&&exercise.test(title(h)))??sections.at(-1)!;
  const body=sections.slice(1,sections.indexOf(stop)+1);
  let anchor=body.find(h=>/^ví dụ|^minh hoạ|^minh họa/i.test(title(h)))??body[Math.floor(body.length/2)];
  let activity=choose(slug);
  if(!activity&&title(sections[0])==="Nhiệm vụ của bạn"&&title(stop)==="Gợi ý đáp án"){
    const task=sections[0].nextElementSibling;
    const check=stop.nextElementSibling;
    if(task?.matches("p")&&check?.matches("p")&&title(task).length<380){
      anchor=body.find(h=>title(h)==="Ví dụ có hướng giải")??stop;
      activity={label:"Thử trước khi xem lời giải",mount(host){
        const label=document.createElement("label");
        label.textContent=title(task);
        const input=document.createElement("textarea");
        input.rows=3;
        input.maxLength=1500;
        input.autocomplete="off";
        input.placeholder="Ghi cách làm của bạn ở đây…";
        label.htmlFor=input.id="mini-draft";
        const button=document.createElement("button");
        button.type="button";
        button.textContent="Đối chiếu với gợi ý";
        const answer=document.createElement("div");
        answer.hidden=true;
        answer.className="mini-solution";
        answer.textContent=title(check);
        answer.id="mini-solution";
        button.setAttribute("aria-controls",answer.id);
        button.setAttribute("aria-expanded","false");
        button.onclick=()=>{
          answer.hidden=!answer.hidden;
          button.textContent=answer.hidden?"Đối chiếu với gợi ý":"Ẩn gợi ý";
          button.setAttribute("aria-expanded",String(!answer.hidden));
        };
        host.append(label,input,button,answer);
      }};
    }
  }
  if(!activity){
    // Recall only material already read, away from answer keys and end-of-lesson games.
    const terms:string[]=JSON.parse(article.dataset.lessonTerms??"[]");
    const paragraphs=Array.from(article.querySelectorAll<HTMLElement>(":scope > p"));
    for(const paragraph of paragraphs){
      if(!(paragraph.compareDocumentPosition(stop)&Node.DOCUMENT_POSITION_FOLLOWING))break;
      if(paragraph.querySelector("a, img, br, math, button")||paragraph.classList.contains("tv-answer"))continue;
      const emphasized=Array.from(paragraph.querySelectorAll("strong,code"),title).filter(word=>word.length>=4);
      const line=recallLine(title(paragraph),[...emphasized,...terms].sort((a,b)=>b.length-a.length));
      if(!line)continue;
      const targets=body.filter(h=>paragraph.compareDocumentPosition(h)&Node.DOCUMENT_POSITION_FOLLOWING);
      if(!targets.length)continue;
      anchor=targets[1]??targets[0];
      activity={label:"Nhớ lại cùng Bíp",mount:host=>mountRecall(host,line)};
      break;
    }
  }
  if(!activity||!anchor)return;
  if(pythonSlugs.includes(slug)&&arrangeSlugs.includes(slug)){
    insert({label:"Ghép cho đúng",mount:host=>mountArrange(host,slug)},body[0],"ghep-cung-bip");
  }
  insert(activity,anchor,"thu-cung-bip");
}

function insert(activity:Activity,anchor:HTMLElement,id:string){
  const frame=document.createElement("aside");
  frame.className="mini-lesson";
  frame.id=id;
  frame.setAttribute("aria-label",activity.label);
  const head=document.createElement("div");
  head.className="mini-head";
  const bip=document.querySelector<HTMLTemplateElement>("#mini-bip")!.content.cloneNode(true);
  const label=document.createElement("strong");
  label.textContent=activity.label;
  const reset=document.createElement("button");
  reset.type="button";
  reset.textContent="↺ Làm lại";
  const task=document.createElement("div");
  task.className="mini-task";
  head.append(bip,label,reset);
  frame.append(head,task);
  if(anchor.previousElementSibling?.classList.contains("play-stop"))anchor=anchor.previousElementSibling as HTMLElement;
  anchor.before(frame);
  activity.mount(task);
  reset.onclick=()=>{
    reactBip(frame,"curious");
    task.replaceChildren();
    activity.mount(task);
    task.querySelector<HTMLElement>("button:not(:disabled),input,select,textarea")?.focus({preventScroll:true});
  };
  if(location.hash==="#"+id)frame.scrollIntoView({block:"start"});
}
