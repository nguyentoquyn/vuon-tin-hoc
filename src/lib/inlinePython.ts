import "../styles/inline-python.css";
import {exercises} from "./inlinePythonModel.ts";
export {pythonSlugs} from "./inlinePythonModel.ts";

function el<K extends keyof HTMLElementTagNameMap>(tag:K,text=""){
  const node=document.createElement(tag);
  node.textContent=text;
  return node;
}
import {exerciseBip} from "./bip.ts";
export function mountPython(host:HTMLElement,slug:string):void{
  const exercise=exercises[slug];
  if(!exercise)return;
  const form=el("form"), label=el("label",exercise.label),value=el("b"),slider=el("input");
  form.className="ip-mini";
  slider.type="range";slider.min=String(exercise.min);slider.max=String(exercise.max);
  slider.value=String(exercise.start);
  slider.setAttribute("aria-label",exercise.label);
  label.append(value,slider);
  const code=el("div"),rail=el("div"),result=el("div");
  code.className="ip-code";rail.className="ip-rail";result.className="ip-feedback";
  result.setAttribute("role","status");
  const answer=el("input"),submit=el("button","Chạy thử"),edit=el("select");
  const task=exercise.trace(exercise.start);
  const repair=task.repair;
  const heat=task.code.startsWith("nong");
  if(repair){
    for(const op of [">",">=","<=","<"])edit.append(el("option",op));
    edit.value=heat?">=":">";
    edit.setAttribute("aria-label","Dấu so sánh");
    const [before,after]=task.code.split(/>=?/);
    code.append(el("span",before),edit,el("span",after));
    submit.textContent="Kiểm tra";
  }else{
    answer.type="number";answer.step="1";answer.required=true;
    answer.setAttribute("aria-label",exercise.prompt);
    answer.placeholder="Dự đoán";
    if(slug!=="tong-cac-so-theo-dieu-kien")answer.inputMode="numeric";
  }
  const line=el("div");
  line.className="ip-line";
  if(!repair)line.append(answer);
  line.append(submit);
  form.append(label,code,el("strong",exercise.prompt),line,rail,result);
  host.replaceChildren(form);
  const clear=()=>{
    result.textContent="";delete result.dataset.ok;rail.replaceChildren();
    const n=Number(slider.value);
    value.textContent=String(n);
    if(!repair)code.textContent=exercise.trace(n).code;
    else{
      const cut=heat?30:5;
      const yes=edit.value===">"?n>cut:edit.value===">="?n>=cut:edit.value==="<"?n<cut:n<=cut;
      result.textContent="Với "+n+", dòng hiện tại cho "+(yes?"True":"False")+".";
    }
  };
  slider.oninput=()=>{answer.value="";clear()};
  answer.oninput=edit.onchange=()=>{clear();exerciseBip(host,"type")};
  form.onsubmit=e=>{
    e.preventDefault();
    const n=Number(slider.value),trace=exercise.trace(n);
    const success=repair?edit.value===(heat?">":">="):answer.valueAsNumber===trace.answer;
    exerciseBip(host,success?"correct":repair?"debug":"surprise");
    result.dataset.ok=String(success);
    result.textContent=(success?"Đúng rồi! ":"Thử lại nhé. ")+(repair?"Các ô trên là kết quả cần có. ":"Kết quả là "+trace.answer+". ")+trace.why;
    rail.replaceChildren();
    if(!trace.labels.length)rail.append(el("span","Không có lượt nào · Tổng = 0"));
    trace.labels.forEach((name,i)=>{
      const card=el("span");
      card.append(el("small",name),el("b",repair?(trace.values[i]?"True":"False"):String(trace.values[i])));
      card.style.animationDelay=i*65+"ms";
      rail.append(card);
    });
  };
  clear();
}
