import {recordCard} from "./recallDeck";
type Pair = { question:string; answer:string };
const text = (node: Element) => node.textContent?.trim() ?? "";

function extract(article: Element) {
  for (const heading of [...article.querySelectorAll(":scope > h2,:scope > h3")].reverse()) {
    const before = heading.previousElementSibling;
    const after = heading.nextElementSibling;
    if (!after) continue;
    let pairs: Pair[] = [];
    let start = before;
    if (/bài tập và lời giải/i.test(text(heading)) && after.matches("ol")) {
      start = after;
      pairs = [...after.children].map(li => {
        const [question,answer] = text(li).split(/\s+Lời giải:\s*/);
        return {question,answer};
      });
    } else if ((/^(đáp án|lời giải|gợi ý trả lời)/i.test(text(heading)) ||
      (heading.matches("h3") && /^gợi ý đáp án/i.test(text(heading)))) && before) {
      if (before.matches("ol") && after.matches("ol") && before.children.length === after.children.length) {
        pairs = [...before.children].map((li,i) => ({question:text(li),answer:text(after.children[i])}));
      } else if (before.matches("ol") && after.matches("p") && before.previousElementSibling?.matches("p")) {
        pairs = [{question: text(before), answer: text(after)}];
      } else if (before.matches("p") && after.matches("p,ul,ol") && before.previousElementSibling?.matches("h2,h3")
        && (!after.nextElementSibling || after.nextElementSibling.matches("h2,h3,.play-stop,template#mini-bip") || text(after.nextElementSibling).startsWith("Xem "))) {
        pairs = [{question:text(before),answer:text(after)}];
      }
    }
    if (start && pairs.length && pairs.every(p => p.answer && p.question) && !start.querySelector("pre,table,img") && !after.querySelector("pre,table,img"))
      return {start,after,pairs};
  }
}

export function addReview(article: Element, panel: HTMLElement) {
  const round = extract(article);
  if (!round) return;
  const {start,after,pairs} = round;
  const match = pairs.length > 1 && pairs.length <= 6 && pairs.every(p => p.answer.length <= 260)
    && new Set(pairs.map(p => p.answer)).size === pairs.length;
  const name = match ? "Ghép lời giải" : "Lật thẻ tự kiểm tra";
  panel.dataset.mode = match ? "match" : "flip";
  start.before(panel);
  panel.hidden = false;
  if (!document.querySelector("[data-action=game]")) {
    const link = document.createElement("a");
    link.dataset.action = "game";
    link.href = "#" + panel.id;
    link.textContent = match ? "Chơi ghép lời giải" : "Lật thẻ ôn bài";
    link.onclick = e => {
      e.preventDefault();
      if (!panel.hasAttribute("data-playing")) begin(pairs);
      panel.scrollIntoView();
      prompt.focus({preventScroll:true});
    };
    document.querySelector(".resourcehead .actions")?.prepend(link);
  }
  const label = document.createElement("small");
  const prompt = document.createElement("strong");
  prompt.tabIndex = -1;
  const options = document.createElement("div");
  options.className = "answers";
  const feedback = document.createElement("div");
  feedback.setAttribute("role","status");
  feedback.setAttribute("aria-atomic","true");
  const explain = document.createElement("small");
  explain.textContent = "Nói lại cho Bíp bằng lời của bạn. Chi tiết nào giúp bạn chọn cách giải này?";
  explain.hidden = true;
  const controls = document.createElement("div");
  controls.className = "stop-actions";
  panel.append(label,prompt,options,feedback,explain,controls);

  function button(title:string, action:()=>void, host=controls) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = title;
    b.onclick = action;
    host.append(b);
    return b;
  }
  let queue: Pair[];
  let missed: Pair[];
  let index: number;
  let saved = true;
  const slug = document.querySelector<HTMLElement>(".journey[data-lesson]")?.dataset.lesson || "";
  const title = document.querySelector("h1")?.textContent?.trim() || slug;
  function remember(pair:Pair, right:boolean) {
    if(!right) missed.push(pair);
    const ok = recordCard({...pair,slug,title},right?"remember":"miss");
    if(!ok) saved=false;
    return ok;
  }
  function intro() {
    explain.hidden = true;
    label.textContent = "Ôn cùng Bíp · " + pairs.length + " câu";
    prompt.textContent = name;
    feedback.textContent = "";
    options.replaceChildren();
    controls.replaceChildren();
    button("▶ Thử sức",()=>begin(pairs)).className = "go";
    panel.removeAttribute("data-playing");
    start.classList.remove("review-original");
    after.classList.remove("review-original");
  }
  function begin(batch:Pair[]) {
    queue = batch;
    missed = [];
    saved = true;
    index = 0;
    panel.setAttribute("data-playing","");
    start.classList.add("review-original");
    after.classList.add("review-original");
    show();
  }
  function exit() {
    intro();
    controls.querySelector("button")!.focus();
  }
  function show() {
    explain.hidden = true;
    feedback.textContent = "";
    options.replaceChildren();
    controls.replaceChildren();
    if (index === queue.length) {
      window.dispatchEvent(new CustomEvent("vt-review",{detail:{missed:missed.length}}));
      label.textContent = name + " · Kết quả";
      if(!saved) feedback.textContent = "Không lưu được một số thẻ trên máy. Bạn vẫn có thể ôn lại ngay ở đây.";
      else if(missed.length) feedback.textContent = "Bíp đã lưu câu cần ôn vào Sổ câu hay quên ở trang chủ và Kho ngoại tuyến. Sổ giữ tối đa 80 câu trên máy này.";
      prompt.textContent = missed.length ? "Đã nắm " + (index-missed.length) + "/" + index + " câu" : "★ Đã nắm cả " + index + " câu!";
      if (missed.length) button("Ôn lại " + missed.length + " câu",()=>begin(missed)).className = "go";
      button("Chơi lại",()=>begin(pairs));
    } else {
      const current = queue[index];
      label.textContent = name + " · Câu " + (index+1) + "/" + queue.length;
      prompt.textContent = current.question;
      if (match) {
        const choices = pairs.slice();
        for (let i=choices.length-1;i>0;i--) {
          const j = Math.floor(Math.random()*(i+1));
          [choices[i],choices[j]] = [choices[j],choices[i]];
        }
        for (const choice of choices) {
          const b = button(choice.answer,()=>{
            for (const option of options.querySelectorAll("button")) {
              option.disabled = true;
              if (option.textContent === current.answer) option.dataset.right = "true";
            }
            const right = current === choice;
            b.dataset.right = String(right);
            const stored = remember(current,right);
            feedback.textContent = right ? "★ Ghép đúng rồi!" : "Lời giải của câu này là " + current.answer;
            if(!right && stored) feedback.textContent += "\nĐã lưu vào Sổ câu hay quên.";
            const next = button(index+1 === queue.length ? "Xem kết quả" : "Câu tiếp →", advance);
            controls.prepend(next);
            next.className = "go";
            next.focus();
          },options);
        }
      } else {
        button("Lật xem lời giải",()=>{
          feedback.textContent = current.answer;
          explain.hidden = false;
          options.replaceChildren();
          button("Đã hiểu",()=>{remember(current,true);advance()},options).focus();
          button("Cần ôn lại",()=>{remember(current,false);advance()},options);
        },options);
      }
    }
    button("Đọc bài tập gốc",exit);
    prompt.focus();
  }
  function advance(){ index++; show() }
  intro();
}
