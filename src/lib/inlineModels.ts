import {dataPractice,logicPractice} from "./logicDataPractice.ts";
import {runCircuit,source,truth} from "./logicModel.ts";

function node<K extends keyof HTMLElementTagNameMap>(tag:K,text:string,parent:HTMLElement){
  const el=document.createElement(tag);el.textContent=text;parent.append(el);return el;
}
export function summary(values:number[]){
  if(!values.length)return null;
  const sorted=[...values].sort((a,b)=>a-b);
  const sum=values.reduce((a,b)=>a+b,0);
  const median=(sorted[Math.floor((sorted.length-1)/2)]+sorted[Math.floor(sorted.length/2)])/2;
  return {sum,mean:sum/values.length,median};
}
import {showFeedback} from "./learningFeedback.ts";
import {exerciseBip} from "./bip.ts";
export function miniModel(slug:string){
  const circuit=logicPractice(slug,"","");
  if(circuit)return {label:"Bật tắt tín hiệu",mount(host:HTMLElement){
    const {model}=circuit;
    const bits=model.bits.slice();
    const count=model.three?3:2;
    node("strong","Đổi từng đầu vào để tìm khi nào Y bằng 1.",host);
    const pads=node("div","",host);pads.className="mini-actions";
    const controls=bits.slice(0,count).map((_,i)=>{
      const button=node("button","",pads);
      button.onclick=()=>{bits[i]=1-bits[i];update()};
      return button;
    });
    const output=node("output","",pads);
    const lines=model.gates.map(()=>node("div","",host));
    const seen=new Set<string>();
    const feedback=node("div","",host);
    output.setAttribute("aria-live","off");
    feedback.setAttribute("role","status");
    feedback.setAttribute("aria-atomic","true");
    function update(){
      const signals=runCircuit(model,bits);
      controls.forEach((button,i)=>{
        button.textContent=source(i)+" · "+bits[i];button.setAttribute("aria-pressed",String(!!bits[i]));
      });
      const y=signals.at(-1);
      output.textContent="Y = "+y;
      output.dataset.on=String(y);
      model.gates.forEach(({a,b,op},i)=>{
        const read=(j:number)=>source(j)+"("+signals[j]+")";
        const formula=op==="NOT"?"NOT "+read(a):read(a)+" "+op+" "+read(b);
        lines[i].textContent=(i===lines.length-1?"Y":source(i+3))+" = "+formula+" = "+signals[3+i];
        lines[i].className="mini-wire";
      });
      const before=seen.size;
      seen.add(bits.slice(0,count).join(""));
      const rows=truth(model);
      const complete=seen.size===rows.length;
      const firstComplete=complete&&before<seen.size;
      if(before)exerciseBip(host,firstComplete?"celebrate":y?"correct":"watch");
      showFeedback(feedback,firstComplete?"correct":"hint","Y = "+y+". "+(complete?
        "Đã thử đủ. Y bật ở "+rows.filter(r=>r.at(-1)).length+"/"+rows.length+" trường hợp.":
        "Đã thử "+seen.size+"/"+rows.length+" tổ hợp."));
    }
    update();
  }};
  const sample=dataPractice(slug,"","");
  if(!sample||sample.sheet.rows.length<2)return null;
  const {sheet,measure}=sample;
  const values=sheet.rows.map(row=>Number(row[measure]));
  if(values.some((n,i)=>!Number.isFinite(n)||n<0||!sheet.rows[i][measure].trim()))return null;
  return {label:"Thử đổi mẫu dữ liệu",mount(host:HTMLElement){
    const kept=new Set(values.keys());
    node("strong","Chạm một dòng để bỏ hoặc thêm lại. Trung bình và trung vị đổi ra sao?",host);
    node("div",sheet.headers[0]+" · "+sheet.headers[measure],host).className="mini-caption";
    const format=new Intl.NumberFormat("vi-VN",{maximumFractionDigits:2});
    const graph=node("div","",host);graph.className="mini-graph";
    const rows=values.map((value,i)=>{
      const button=node("button","",graph);
      node("span",sheet.rows[i][0],button);
      const bar=node("i","",button);
      bar.style.width=value/Math.max(1,...values)*100+"%";
      node("b",format.format(value),button);
      button.onclick=()=>{if(kept.has(i))kept.delete(i);else kept.add(i);update()};
      return button;
    });
    const result=node("output","",host);
    result.className="mini-stats";
    function update(){
      rows.forEach((button,i)=>button.setAttribute("aria-pressed",String(kept.has(i))));
      const stats=summary([...kept].map(i=>values[i]));
      result.textContent=stats?kept.size+" dòng · Trung bình "+format.format(stats.mean)+" · Trung vị "+format.format(stats.median):"Chọn ít nhất một dòng để tính.";
    }
    update();
  }};
}
