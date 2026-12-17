import {exerciseBip} from "./bip.ts";
import {showFeedback} from "./learningFeedback.ts";
import {normalize} from "./catalogFilters.ts";

export type RecallLine={before:string;word:string;after:string};
export function answerKey(text:string){
  return normalize(text.trim().normalize("NFC")).replace(/\s+/g," ");
}

// Ask for a verbatim term, never infer the truth of a student's explanation.
// Do not split a decimal, identifier or filename when looking for a sentence.
export function recallLine(paragraph:string,terms:string[]):RecallLine|null{
  const lines=paragraph.trim().split(/(?<=[.!?])\s+(?=[\p{Lu}])/u);
  for(const raw of terms){
    const term=raw.trim();
    if(term.length<3||term.length>36||!/^(\p{L}[\p{L}\d_+#-]*)( [\p{L}\d_+#-]+){0,5}$/u.test(term)
      ||/^(?:lớp|tin học|học sinh|thực hành|bài luyện|kết nối tri thức|bài tập|chuyên đề|bài học|hsg|icpc|lập trình|ví dụ|dữ liệu|python|thuật toán|kiểm tra|chương trình|máy tính|kết quả)(?: \d+)?$/i.test(term))continue;
    for(const line of lines){
      if(line.length<40||line.length>215||!/[.!]$/.test(line)||/https?:|[{}]|_{2,}/.test(line))continue;
      const lower=line.toLowerCase(),key=term.toLowerCase();
      const i=lower.indexOf(key);
      if(i<0||lower.indexOf(key,i+1)!==-1)continue;
      const end=i+term.length;
      if(/[\p{L}\d_+#]/u.test((line[i-1]??"")+(line[end]??"")))continue;
      return {before:line.slice(0,i),word:line.slice(i,end),after:line.slice(end)};
    }
  }
  return null;
}

export function mountRecall(host:HTMLElement,line:RecallLine){
  const prompt=document.createElement("label");
  const quote=document.createElement("div");
  quote.className="mini-quote";
  const gap=document.createElement("b");
  gap.textContent="…";
  quote.append(line.before,gap,line.after);
  const input=document.createElement("input");
  input.autocomplete="off";
  input.placeholder="Có thể gõ không dấu";
  input.maxLength=80;
  prompt.htmlFor=input.id="mini-term";
  prompt.textContent="Điền thuật ngữ trong câu gốc";
  const actions=document.createElement("div");
  actions.className="mini-actions";
  const status=document.createElement("div");
  status.setAttribute("role","status");
  status.setAttribute("aria-atomic","true");
  const check=document.createElement("button");
  check.type="button";
  check.textContent="Đối chiếu";
  const hint=document.createElement("button");
  hint.type="button";
  hint.textContent="Gợi ý";
  actions.append(input,check,hint);
  host.append(prompt,quote,actions,status);
  let missed=false,finished=false,last:string|undefined;
  function finish(success:boolean){
    if(finished)return;
    finished=true;
    exerciseBip(host,success?(missed?"celebrate":"correct"):"review");
    gap.textContent=line.word;
    actions.hidden=true;
    quote.tabIndex=-1;
    quote.focus({preventScroll:true});
    showFeedback(status,success?(missed?"recovered":"correct"):"hint",
      success?"Khớp với câu gốc!":"Hãy thử giải thích thuật ngữ vừa mở bằng lời của bạn.");
  }
  check.onclick=()=>{
    const key=answerKey(input.value);
    if(finished||last===key)return;
    last=key;
    if(key===answerKey(line.word))return finish(true);
    exerciseBip(host,key?"encourage":"hint");
    if(key){
      missed=true;
      const words=line.word.split(" ");
      const clue=words.length===1?"Từ cần điền có "+line.word.length+" ký tự.":"Cụm cần điền có "+words.length+" từ.";
      showFeedback(status,"retry","Chưa khớp. "+clue+" Đọc lại phần ngay sau chỗ trống.");
    }else showFeedback(status,"hint","Nhập từ còn thiếu hoặc xem gợi ý.");
    input.focus({preventScroll:true});
  };
  input.onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing){e.preventDefault();check.click()}};
  hint.onclick=()=>{
    exerciseBip(host,"hint");
    gap.textContent=line.word.split(" ").map(word=>word[0]+"·".repeat(word.length-1)).join(" ");
    showFeedback(status,"hint","Bíp đã mở chữ cái đầu của từng từ.");
    hint.textContent="Xem câu gốc";
    hint.onclick=()=>finish(false);
  };
}
