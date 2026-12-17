import {mountAlgorithm,algorithmSlugs} from "./inlineAlgorithm";
import {mountPython,pythonSlugs} from "./inlinePython";
import {mountArrange,arrangeSlugs} from "./inlineArrange";
import {mountRecall,recallLine} from "./inlineRecall";
import {miniModel} from "./inlineModels";
import {modeOf} from "./inlineAlgorithmModel.ts";
import {reactBip} from "./bip.ts";
import "../styles/inline-lesson.css";

type Activity={label:string;mount:(host:HTMLElement)=>void};
function choose(slug:string):Activity|null{
  if(pythonSlugs.includes(slug))return {label:"Thử với Python",mount:host=>mountPython(host,slug)};
  if(arrangeSlugs.includes(slug))return {label:"Ghép cho đúng",mount:host=>mountArrange(host,slug)};
  if(algorithmSlugs.includes(slug))return {label:"Thử thuật toán",mount:host=>mountAlgorithm(host,slug)};
  return miniModel(slug);
}
const exercise=/^(?:luyện tập|bài luyện|tự luyện|tự kiểm tra|thực hành|dừng lại|bài tập|gợi ý đáp án|đáp án|lời giải|tự rà soát|nhiệm vụ luyện tập)/i;

export function inlineLesson(article:HTMLElement){
  const slug=article.dataset.lessonId;
  if(!slug||article.querySelector("#thu-cung-bip"))return;
  const sections=Array.from(article.querySelectorAll<HTMLElement>(":scope > h2"));
  if(sections.length<2)return;
  const title=(h:Element)=>h.textContent?.trim()??"";
  const stop=sections.find((h,i)=>i>0&&exercise.test(title(h)))??sections.at(-1)!;
  const body=sections.slice(1,sections.indexOf(stop)+1);
  const example=body.find(h=>/^ví dụ|^minh hoạ|^minh họa/i.test(title(h)));
  const concept=slug==="tim-kiem"?body.find(h=>/tìm kiếm nhị phân/i.test(title(h))):example;
  // Show the example before asking students to apply it, unless it reveals the answer.
  let anchor=concept&&concept!==stop&&!/hướng giải|lời giải|đáp án/i.test(title(concept))
    ? sections[sections.indexOf(concept)+1] : concept??body[Math.floor(body.length/2)];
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
          reactBip(host.closest(".mini-lesson"),answer.hidden?"think":"hint");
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
  insert(activity,anchor,"thu-cung-bip",slug);
}

// One optional oral prompt, not another scored exercise. No microphone or saved input.
function promptFor(task:HTMLElement,slug:string){
  if(task.querySelector(".mini-quote"))return "Từ vừa điền có nghĩa gì? Nêu một ví dụ khác với câu trong bài.";
  if(task.querySelector(".mini-solution"))return "Cách làm của bạn khác gợi ý ở đâu? Vì sao bạn giữ hoặc sửa bước đó?";
  if(task.querySelector(".mini-graph"))return "Khi bỏ một dòng, trung bình và trung vị thay đổi thế nào? Vì sao?";
  if(task.querySelector(".mini-wire"))return "Tín hiệu vừa đổi đi qua những cổng nào trước khi tới Y?";
  if(task.querySelector(".ip-mini"))return "Dòng mã nào quyết định kết quả? Nếu đổi đầu vào, bạn dự đoán gì?";
  if(task.querySelector(".ia-board"))return "Bạn dựa vào dấu hiệu nào để đặt thẻ vào đúng ô?";
  switch(modeOf(slug)){
    case "find": case "descending":return "So sánh đích với ô giữa giúp bạn bỏ nửa nào? Khi nào bạn dừng?";
    case "tree": case "negative": case "route":return "Bạn đã so sánh những tổng trọng số nào để chọn phương án?";
    case "stack": case "queue":return "Phần tử nào đi vào trước? Vì sao thứ tự lấy ra lại như vậy?";
    case "bag":return "Làm thế nào để vừa đủ sức chứa mà vẫn được nhiều điểm nhất?";
    case "window":return "Khi cửa sổ dịch sang phải một ô, bạn cộng số nào và trừ số nào?";
    case "bubble": case "insert": case "select":return "Sau lượt này, phần nào của dãy đã đúng thứ tự? Vì sao?";
    default:return "Bước nào quyết định kết quả? Nếu thay một dữ kiện, điều gì sẽ đổi?";
  }
}

function reflection(task:HTMLElement,slug:string){
  const note=document.createElement("details");
  note.className="mini-reflect";
  note.hidden=true;
  const summary=document.createElement("summary");
  summary.textContent="Giải thích cho Bíp";
  const prompt=document.createElement("div");
  prompt.textContent=promptFor(task,slug);
  note.append(summary,prompt);
  // Reuse each activity's existing evidence. A slider preview or a selected
  // (but not yet placed) tile is not an attempt.
  const update=()=>{
    const attempted=task.querySelector(
      '[data-vt-feedback]:not([data-vt-feedback="hint"]), .mini-solution:not([hidden]), .mini-actions[hidden], .mini-wire, .mini-stats'
    );
    note.hidden=!attempted;
    if(note.hidden)note.open=false;
  };
  for(const name of ["click","input","submit","pointerup"])task.addEventListener(name,update);
  return note;
}

function insert(activity:Activity,anchor:HTMLElement,id:string,slug?:string){
  const frame=document.createElement("aside");
  frame.className="mini-lesson";
  frame.id=id;
  frame.setAttribute("aria-label",activity.label);
  const head=document.createElement("div");
  head.className="mini-head";
  const bip=document.querySelector<HTMLTemplateElement>("#mini-bip")?.content.cloneNode(true);
  const label=document.createElement("strong");
  label.textContent=activity.label;
  const reset=document.createElement("button");
  reset.type="button";
  reset.textContent="↺ Làm lại";
  const task=document.createElement("div");
  task.className="mini-task";
  if(bip)head.append(bip);
  head.append(label,reset);
  frame.append(head,task);
  frame.addEventListener("keydown",e=>{
    if(e.key==="Enter"&&e.repeat&&!e.isComposing&&e.target instanceof HTMLElement&&e.target.matches("button,input")) {
      e.preventDefault();
      e.stopPropagation();
    }
  },true);
  if(anchor.previousElementSibling?.classList.contains("play-stop"))anchor=anchor.previousElementSibling as HTMLElement;
  activity.mount(task);
  if(!task.childElementCount)return;
  const note=slug?reflection(task,slug):null;
  if(note)frame.append(note);
  anchor.before(frame);
  reset.onclick=()=>{
    if(note){note.hidden=true;note.open=false}
    reactBip(frame,"curious");
    task.replaceChildren();
    activity.mount(task);
    task.querySelector<HTMLElement>("button:not(:disabled),input,select,textarea")?.focus({preventScroll:true});
  };
  if(location.hash==="#"+id)frame.scrollIntoView({block:"start"});
}
