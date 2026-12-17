import type {Card} from "./recallDeck.ts";
import {assessDraft} from "./teachAssessment";
import {renderFeedback} from "./teachFeedback";
import {drillFor} from "./teachDrills";
import styles from "../styles/teach-back.css?inline";

// The module loads only when a learner opens a flashcard.
const style=document.createElement("style");
style.textContent=styles;
document.head.append(style);

function cues(card:Card) {
  if(card.origin)return ["Bạn nhớ gì từ đoạn đã đánh dấu?", "Ý nào trong ghi chú bạn muốn giải thích rõ hơn?"];
  switch(card.source) {
    case "python": return ["Dự đoán kết quả và giải thích từng bước chạy.", "Với đầu vào nhỏ nhất, chương trình có chạy như bạn dự đoán?"];
    case "hsg":
    case "icpc": return ["Nêu ý tưởng, độ phức tạp và một trường hợp biên.", "Nếu tăng kích thước đầu vào lên 10 lần, cách làm còn phù hợp?"];
    case "game": return ["Bạn sẽ chọn bước nào? Vì sao?", "Sau bước đó, điều gì thay đổi trên màn chơi?"];
    default: return ["Giải thích bằng lời của bạn và cho một ví dụ.", "Ví dụ của bạn có tuân theo quy tắc trong lời giải?"];
  }
}

export function promptDraft(root:HTMLElement,card:Card) {
  const label=document.createElement("label");
  label.textContent="Giảng lại cho Bíp · Tùy chọn";
  const box=document.createElement("textarea");
  box.rows=3;
  box.maxLength=2000;
  box.autocomplete="off";
  box.spellcheck=false;
  box.placeholder=cues(card)[0];
  const hint=document.createElement("small");
  hint.textContent="Bíp đối chiếu ý chính ngay trên máy. Bản nháp sẽ mất khi bạn rời thẻ.";
  const check=document.createElement("button");
  check.type="button";
  check.dataset.assess="";
  check.textContent="Nhờ Bíp góp ý";
  check.disabled=true;
  const feedback=document.createElement("div");
  feedback.dataset.feedback="";
  feedback.tabIndex=-1;
  feedback.setAttribute("role","status");
  feedback.setAttribute("aria-atomic","true");
  box.oninput=()=>{
    feedback.replaceChildren();
    check.disabled=!box.value.trim();
  };
  check.onclick=()=>{
    const result=assessDraft(card,box.value);
    renderFeedback(feedback,result);
    // A short reference may itself be a concept chip. Keep the hint without exposing it.
    const key=(text:string)=>text.normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
    const answer=key(card.answer);
    if(answer && key(feedback.textContent??"").includes(answer)){
      feedback.replaceChildren();
      const safe=document.createElement("strong");
      safe.dataset.teachFeedback="uncertain";
      safe.textContent="Hãy thử giải thích bằng một ví dụ rồi lật thẻ để đối chiếu.";
      feedback.append(safe);
    }
    if(result.status==="uncertain"||card.origin){
      const note=document.createElement("p");
      note.className="teach-self";
      note.textContent=card.origin?"Đây là ghi chú của bạn. Lật thẻ để tự đối chiếu với đoạn đã lưu.":"Cách diễn đạt khác vẫn có thể đúng. Lật thẻ, so sánh ý chính rồi tự chọn mức nhớ.";
      feedback.append(note);
    }
    feedback.focus();
  };
  const revise=document.createElement("button");
  revise.type="button";
  revise.textContent="Sửa câu trả lời";
  revise.onclick=()=>box.focus();
  label.append(box);
  root.replaceChildren(label,hint,check,feedback,revise);
}

export function compare(root:HTMLElement,after:HTMLElement,card:Card,retry:()=>void) {
  const drill=card.origin?undefined:drillFor(card);
  if(drill) {
    const details=document.createElement("details");
    details.dataset.drill="";
    const summary=document.createElement("summary");
    summary.textContent="Thử sức nâng cao cùng Bíp";
    const label=document.createElement("label");
    label.textContent=drill.question;
    const box=document.createElement("textarea");
    box.rows=4;
    box.maxLength=2000;
    box.autocomplete="off";
    box.spellcheck=false;
    box.placeholder="Viết từng ý riêng. Ví dụ cách ghi chi phí: Thời gian O(…). Bộ nhớ O(…).";
    label.append(box);
    const check=document.createElement("button");
    check.type="button";
    check.disabled=true;
    check.textContent="Kiểm tra từng ý";
    const feedback=document.createElement("div");
    feedback.dataset.feedback="";
    feedback.tabIndex=-1;
    feedback.setAttribute("role","status");
    box.oninput=()=>{
      feedback.replaceChildren();
      check.disabled=!box.value.trim();
    };
    check.onclick=()=>{
      renderFeedback(feedback,assessDraft({...card,...drill},box.value));
      feedback.focus();
    };
    details.append(summary,label,check,feedback);
    after.after(details);
  }
  const box=root.querySelector("textarea");
  if(!box) return;
  if(!box.value.trim()) {
    root.replaceChildren();
    return;
  }
  box.readOnly=true;
  const feedback=root.querySelector<HTMLElement>("[data-feedback]")!;
  if(!feedback.childElementCount) renderFeedback(feedback,assessDraft(card,box.value));
  root.querySelectorAll("button").forEach(button=>button.remove());
  const label=box.parentElement!;
  label.firstChild!.textContent="Bạn đã giải thích";
  const tip=document.createElement("p");
  tip.textContent="Bíp hỏi thêm · "+cues(card)[1];
  const button=document.createElement("button");
  button.type="button";
  button.textContent="Che đáp án và thử lại";
  button.onclick=()=>{
    retry();
    promptDraft(root,card);
    root.querySelector("textarea")!.focus();
  };
  after.replaceChildren(tip,button);
}
