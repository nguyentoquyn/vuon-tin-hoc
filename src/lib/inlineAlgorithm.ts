import {exerciseBip} from "./bip.ts";
import {showFeedback,clearFeedback} from "./learningFeedback.ts";
import {change,searchTrace,modeOf,network,firstPass} from "./inlineAlgorithmModel.ts";
import "../styles/inline-algorithm.css";
export {algorithmSlugs} from "./inlineAlgorithmModel.ts";

function el<K extends keyof HTMLElementTagNameMap>(tag:K,text=""){
  const node=document.createElement(tag);
  node.textContent=text;
  return node;
}

export function mountAlgorithm(host:HTMLElement,slug:string){
  const mode=modeOf(slug);
  if(!mode)return;
  const board=el("div"),question=el("strong"),picture=el("div"),options=el("div"),status=el("div");
  board.className="ial-board";
  picture.className="ial-art";
  options.className="ial-options";
  status.className="ial-feedback";
  status.setAttribute("role","status");
  status.setAttribute("aria-atomic","true");
  board.append(question,picture,options,status);
  host.replaceChildren(board);
  let missed=false,preview=false;
  function feedback(correct:boolean,text:string){
    if(preview){
      showFeedback(status,"hint",text);
      return;
    }
    exerciseBip(host,correct?(missed?"celebrate":"correct"):"encourage");
    status.dataset.correct=String(correct);
    const lead=correct?(missed?"Sửa đúng rồi! ":"Chính xác! "):"Thử lại. ";
    showFeedback(status,correct?(missed?"recovered":"correct"):"retry",lead+text);
    missed=!correct;
  }
  function choose(labels:string[],answer:(i:number)=>boolean,explain:(i:number)=>string){
    missed=false;
    const buttons=labels.map((label,i)=>{
      const button=el("button",label);
      button.type="button";
      button.onclick=()=>{
        if(button.dataset.correct!==undefined)return;
        const ok=answer(i);
        for(const b of buttons){
          delete b.dataset.correct;
          b.setAttribute("aria-pressed",String(b===button));
        }
        button.dataset.correct=String(ok);
        feedback(ok,explain(i));
      };
      return button;
    });
    options.replaceChildren(...buttons);
  }
  function cells(values:(string|number)[],marked:number[]=[],caption=""){
    const row=el("div");
    row.className="ial-cells";
    values.forEach((value,i)=>{
      const cell=el("span",String(value));
      if(marked.includes(i))cell.className="ial-on";
      row.append(cell);
    });
    picture.replaceChildren(row,...(caption?[el("small",caption)]:[]));
  }
  function tune(name:string,min:number,max:number,start:number,update:(value:number)=>void){
    const label=el("label"),input=el("input"),value=el("b");
    input.type="range";
    input.className="ial-range";
    input.min=String(min);
    input.max=String(max);
    input.value=String(start);
    input.setAttribute("aria-label",name);
    label.append(name,value,input);
    board.insertBefore(label,options);
    const redraw=()=>{
      clearFeedback(status);
      delete status.dataset.correct;
      value.textContent=input.value;
      update(Number(input.value));
    };
    input.oninput=redraw;
    preview=true;
    redraw();
    preview=false;
  }
  if(mode==="coins"){
    question.textContent="Xu 1, 3, 4 dùng tùy ý. Kéo số tiền để bác bỏ quy tắc “lấy xu lớn nhất có thể luôn dùng ít xu nhất”.";
    tune("Số tiền",1,15,5,n=>{
      const {greedy,optimal}=change(n);
      picture.replaceChildren(...[greedy,optimal].map((plan,i)=>{
        const row=el("div");
        row.className="ial-coins";
        row.append(el("small",(i?"Tối ưu":"Tham lam")+" · "+plan.length+" xu"));
        for(const coin of plan)row.append(el("b",String(coin)));
        return row;
      }));
      const found=greedy.length>optimal.length;
      feedback(found,found?"Phản ví dụ: "+greedy.join(" + ")+" cần nhiều xu hơn "+optimal.join(" + ")+".":"Hai cách dùng cùng số xu. Thử một số tiền khác.");
    });
  }else if(mode==="find"||mode==="descending"){
    const desc=mode==="descending";
    question.textContent="Tìm nhị phân, lấy giữa làm tròn xuống. Bíp đã xét ô giữa màu xanh. Tiếp theo xét giá trị nào?";
    tune("Cần tìm",desc?20:3,desc?96:58,desc?88:slug.includes("khong-thay")?20:25,n=>{
      const {values,seen}=searchTrace(n,desc);
      const first=values[seen[0]];
      cells(values,[seen[0]],desc?"Dãy giảm dần":"Dãy tăng dần");
      const labels=[String(values[1]),"Dừng",String(values[5])];
      choose(labels,i=>labels[i]===(seen.length===1?"Dừng":String(values[seen[1]])),i=>{
        const correct=seen.length===1?"Dừng":String(values[seen[1]]);
        const kept=seen.length===1?"Đã gặp đích.": "Giữ nửa "+(seen[1]<seen[0]?"trái":"phải")+" vì "+n+(n>first?" > ":" < ")+first+".";
        return labels[i]===correct?kept+" Dấu vết: "+seen.map(k=>values[k]).join(" → ")+(values.includes(n)?" · Tìm thấy.":" · Hết đoạn, không thấy."):kept+" Xét lại ô giữa.";
      });
    });
  }else if(mode==="tree"||mode==="route"||mode==="negative"){
    const tree=mode==="tree";
    question.textContent=tree?"Chọn hai cạnh nối ba đỉnh với tổng trọng số nhỏ nhất.":"Chọn đường từ A đến C có tổng trọng số nhỏ nhất. Chỉ đi theo chiều mũi tên.";
    tune("Trọng số AC",1,9,tree?1:7,w=>{
      const {names,costs,best,ab,bc}=network(mode,w);
      // Only fixed SVG paths and bounded numbers generated by this module.
      const arrow=tree?"":'<path d="M68 49l9-1-3 9M143 46l8 9-10-1M110 97l8-5-8-5"/>';
      picture.innerHTML=`<svg viewBox="0 0 220 116" role="img" aria-label="AB ${ab}, BC ${bc}, AC ${w}">
        <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><path d="M22 92 110 22 198 92Z"/>${arrow}</g>
        <g fill="var(--action)"><circle cx="22" cy="92" r="16"/><circle cx="110" cy="22" r="16"/><circle cx="198" cy="92" r="16"/></g>
        <g fill="var(--on-action)"><text x="22" y="97">A</text><text x="110" y="27">B</text><text x="198" y="97">C</text></g>
        <text x="51" y="50">${ab}</text><text x="169" y="50">${bc}</text><text x="110" y="82">${w}</text></svg>`;
      choose(names,i=>costs[i]===best,i=>costs[i]!==best?
        "Tổng bạn chọn là "+costs[i]+". "+(tree?"Thử bỏ cạnh nặng nhất.":"So sánh AC với tổng AB + BC."):
        "Bạn chọn "+costs[i]+". "+names.map((name,j)=>name+" = "+costs[j]).join(" · ")+". "+(costs.filter(v=>v===best).length>1?"Có hai phương án tối ưu.":"Chi phí thấp nhất là "+best+"."));
    });
  }else if(mode==="bubble"||mode==="select"||mode==="insert"){
    question.textContent=mode==="bubble"?"Nổi bọt tăng dần. Quét từ trái sang phải một lượt, cần đổi chỗ bao nhiêu lần?":
      mode==="select"?"Sắp xếp chọn tăng dần. Ô nào được chọn đưa lên đầu ở lượt thứ nhất?":"Chèn số màu xanh vào ba ô đã tăng dần. Nó đứng thứ mấy từ trái sang?";
    tune("Giá trị ô xanh",1,9,7,n=>{
      const a=mode==="insert"?[2,4,6,n]:[5,2,n,3,6];
      const {a:sorted,swaps}=firstPass(n);
      const pos=mode==="insert"?3:2;
      const answer=mode==="bubble"?swaps:mode==="select"?a.indexOf(Math.min(...a))+1:a.filter(v=>v<=n).length;
      cells(a,[pos],mode==="insert"?"Chèn sau các số bằng nó.":mode==="select"?"Nếu bằng nhau, chọn ô đầu tiên.":"Chỉ đổi khi số trái lớn hơn số phải.");
      const choices=mode==="bubble"?[0,1,2,3,4]:a.map((_,i)=>i+1);
      choose(choices.map(v=>mode==="select"?"Ô "+v:String(v)),i=>choices[i]===answer,i=>choices[i]!==answer?
        (mode==="bubble"?"Sau mỗi lần đổi, theo dõi số vừa chuyển sang phải.":mode==="select"?"Tìm số nhỏ nhất, ưu tiên ô đầu tiên nếu bằng nhau.":"Đếm các số nhỏ hơn hoặc bằng "+n+" trong ba ô đầu."):
        mode==="bubble"?"Sau 4 lần so sánh và "+swaps+" lần đổi: "+sorted.join(" · "):mode==="select"?"Giá trị nhỏ nhất là "+Math.min(...a)+", gặp đầu tiên ở ô "+answer+".":"Có "+(answer-1)+" số đứng trước "+n+". Dãy mới: "+a.sort((a,b)=>a-b).join(" · "));
    });
  }else if(mode==="stack"||mode==="queue"){
    const stack=mode==="stack";
    question.textContent="Chạm để lấy lần lượt cả bốn thẻ khỏi "+(stack?"ngăn xếp (LIFO).":"hàng đợi (FIFO).");
    const values=["A","B","C","D"];
    const taken:string[]=[];
    const buttons=values.map((v,i)=>{
      const b=el("button",v);
      b.type="button";
      b.onclick=()=>{
        if(b.disabled||b.dataset.correct==="false")return;
        for(const btn of buttons)if(!btn.disabled)delete btn.dataset.correct;
        if(i!==(stack?3-taken.length:taken.length)){
          b.dataset.correct="false";
          feedback(false,stack?"Chọn thẻ vào sau cùng còn lại.":"Chọn thẻ vào sớm nhất còn lại.");
          return;
        }
        taken.push(v);
        b.disabled=true;
        b.dataset.correct="true";
        feedback(true,"Đã lấy "+taken.join(" → ")+(taken.length===4?". Đã rỗng!":""));
        (buttons.find(x=>!x.disabled)??host.closest(".mini-lesson")?.querySelector<HTMLButtonElement>(".mini-head button"))?.focus({preventScroll:true});
      };
      return b;
    });
    picture.textContent="Thứ tự vào: A → B → C → D";
    options.append(...buttons);
  }else if(mode==="bag"){
    question.textContent="Chọn đồ để giá trị lớn nhất, mỗi món chỉ lấy một lần. A nặng 2 được 3 điểm, B nặng 3 được 4, C nặng 4 được 5.";
    tune("Sức chứa",2,9,5,cap=>{
      const plans=Array.from({length:7},(_,k)=>{
        let name="",cost=0,points=0;
        for(let i=0;i<3;i++)if((k+1)&(1<<i)){name+="ABC"[i];cost+=i+2;points+=i+3}
        return {name,cost,points};
      });
      cells(Array(cap).fill("·"),[],"Mỗi ô chứa một đơn vị khối lượng.");
      const best=Math.max(...plans.filter(p=>p.cost<=cap).map(p=>p.points));
      choose(plans.map(p=>p.name),i=>plans[i].cost<=cap&&plans[i].points===best,i=>{
        const {cost,points}=plans[i];
        cells(Array(cap).fill("·"),Array.from({length:cost},(_,i)=>i),cost+" / "+cap+" đơn vị");
        return cost>cap?"Quá tải "+(cost-cap)+" đơn vị.":points+" điểm. Tối đa trong sức chứa này là "+best+" điểm.";
      });
    });
  }else{
    question.textContent="Kéo cửa sổ ba ô. Tổng trong cửa sổ nào lớn nhất?";
    const a=[3,2,1,5,2,4,1];
    const sums=a.map((_,i)=>a.slice(0,i+3).reduce((s,v)=>s+v,0)).slice(0,-2);
    tune("Chỉ số trái",0,4,0,i=>{
      const prefix=a.slice(0,i).reduce((s,v)=>s+v,0);
      cells(a,[i,i+1,i+2],"Đánh số từ 0 · P[k] là tổng k ô đầu.");
      const best=Math.max(...sums);
      feedback(sums[i]===best,"P["+(i+3)+"] − P["+i+"] = "+(prefix+sums[i])+" − "+prefix+" = "+sums[i]+(sums[i]===best?". Đây là tổng lớn nhất.":". Vẫn còn tổng lớn hơn."));
    });
  }
}
