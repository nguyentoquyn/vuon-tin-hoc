import {useEffect,useState} from "react";
import {cases,type Case} from "../lib/counterCases";
import {differs,parseSequence,searchExample,shrink} from "../lib/counterSearch";
import ClinicBip from "./ClinicBip";
import "./counter-lab.css";

const key="vt-counter-v1";
function read(){
  const stored=JSON.parse(localStorage.getItem(key)??"[]");
  return cases.filter(c=>Array.isArray(stored)&&stored.includes(c.id)).map(c=>c.id);
}
function Investigation({c,record,next}:{c:Case,record:()=>void,next:()=>void}){
  const [text,edit]=useState(c.example.join(" "));
  const [note,say]=useState("");
  const [original,keep]=useState<number[]>();
  const [assisted,assist]=useState(false);
  const [checked,check]=useState(false);
  const a=parseSequence(text,c);
  const found=!!a&&differs(c,a);
  function change(s:string){
    edit(s);check(false);say("");keep(undefined);
  }
  function submit(){
    if(!a)return;
    check(true);
    if(found){
      if(!assisted)record();
      say(assisted?"Đã thấy hai kết quả khác nhau với sự trợ giúp của Bíp.":"Bạn đã tìm ra phản ví dụ!");
    }else say("Hai kết quả trùng nhau trên dãy này. Một lần khớp chưa chứng minh thuật toán luôn đúng.");
  }
  function automatic(){
    const result=searchExample(c);
    keep(a??undefined);edit(result.a.join(" "));assist(true);check(true);
    say(result.fallback?"Bíp dùng phản ví dụ dự phòng sau "+result.tested+" lượt thử.":"Bíp tìm ra phản ví dụ sau "+result.tested+" lượt thử.");
  }
  function reduce(){
    if(!a||!found)return;
    const short=shrink(c,a);
    if(short.length<a.length){keep(a);edit(short.join(" "))}
    say(short.length===a.length?"Không thể bỏ thêm phần tử mà vẫn giữ lỗi.":"Từ "+a.length+" xuống "+short.length+" phần tử. Đây là dãy ngắn nhất có thể giữ lại từ dãy vừa thử.");
  }
  return <>
    <div className="cx-work">
      <section><small>{c.level} · {c.topic}</small>
        <h2>{c.title}</h2><p>{c.goal}</p>
        <h3>Lời giải cần kiểm tra</h3><pre><code>{c.code}</code></pre>
        <details><summary>Gợi ý của Bíp</summary><p>{c.hint}</p></details>
      </section>
      <section>
        <label htmlFor="cx-input">Dãy a · 1–8 số nguyên từ {c.min} đến {c.max}</label>
        <input id="cx-input" value={text} autoComplete="off" maxLength={90} onChange={e=>change(e.target.value)}
          onKeyDown={e=>{if(e.key==="Enter")submit()}} aria-invalid={!a}/>
        {!a?<p role="alert">Nhập các số trong khoảng cho phép, cách nhau bằng dấu cách hoặc dấu phẩy.</p>:
          <div className="cx-tiles">{a.map((v,i)=>{
            function alter(delta:number){change(a!.map((x,j)=>j===i?x+delta:x).join(" "))}
            return <div key={i}>
              <button aria-label={"Tăng số thứ "+(i+1)} disabled={v>=c.max} onClick={()=>alter(1)}>+</button>
              <strong>{v}</strong>
              <button aria-label={"Giảm số thứ "+(i+1)} disabled={v<=c.min} onClick={()=>alter(-1)}>−</button>
              <button aria-label={"Bỏ số thứ "+(i+1)} disabled={a.length===1} onClick={()=>change(a.filter((_,j)=>i!==j).join(" "))}>×</button>
            </div>
          })}{a.length<8&&<button onClick={()=>change([...a,Math.max(c.min,Math.min(c.max,0))].join(" "))}>+ Ô</button>}</div>}
        <div className="cx-actions">
          <button className="cx-primary" disabled={!a} onClick={submit}>So sánh</button>
          <button onClick={()=>change(c.example.join(" "))}>Dãy ban đầu</button>
          <button onClick={automatic}>Bíp tìm giúp</button>
        </div>
        <p role="status">{note||"Thay đổi dãy để hai lời giải cho kết quả khác nhau."}</p>
        {a&&checked&&<div className="cx-results" data-found={found}>
          <span>Lời giải trên<b>{c.wrong(a)}</b></span><strong>{found?"≠":"="}</strong>
          <span>Đáp án chuẩn<b>{c.right(a)}</b></span>
        </div>}
        <div className="cx-actions">
          {checked&&found&&<button onClick={reduce}>Thu gọn phản ví dụ</button>}
          {original&&<button onClick={()=>change(original.join(" "))}>Khôi phục dãy trước</button>}
        </div>
      </section>
    </div>
    {checked&&found&&a&&<section className="cx-report">
      <h2>Vì sao lời giải sai?</h2><p>{c.why}</p>
      <div className="cx-work">
        <div><h3>Thử bỏ từng phần tử</h3>
          {a.length===1?<p>Chỉ còn một số. Đề bài yêu cầu dãy không rỗng.</p>:
          <div className="cx-table"><table><thead><tr><th>Bỏ vị trí</th><th>Dãy còn lại</th><th>So sánh</th></tr></thead>
          <tbody>{a.map((_,i)=>{
            const sub=a.filter((_,j)=>i!==j);
            return <tr key={i}><td>{i+1}</td><td>{sub.join(", ")}</td><td data-mismatch={differs(c,sub)}>{c.wrong(sub)} {differs(c,sub)?"≠":"="} {c.right(sub)}</td></tr>
          })}</tbody></table></div>}
        </div>
        <div><h3>Cách sửa</h3><pre><code>{c.fix}</code></pre></div>
      </div>
      <button className="cx-primary" onClick={next}>Ca tiếp theo →</button>
    </section>}
  </>;
}
export default function CounterLab(){
  const [index,set]=useState(0);
  const [done,save]=useState<string[]>([]);
  const [temporary,warn]=useState(false);
  const c=cases[index];
  useEffect(()=>{
    function sync(){try{save(read())}catch{warn(true)}}
    sync();window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[]);
  function record(){
    try{
      const ids=Array.from(new Set([...read(),...done,c.id]));
      localStorage.setItem(key,JSON.stringify(ids));save(ids);
    }catch{warn(true);save(Array.from(new Set([...done,c.id])))}
  }
  function next(){
    const order=[...cases.slice(index+1),...cases.slice(0,index)];
    set(cases.indexOf(order.find(item=>!done.includes(item.id))??order[0]));
    document.getElementById("cx-case")?.focus();
  }
  return <div className="cx">
    <header><ClinicBip pose={done.includes(c.id)?"correct":"curious"} signal={c.id}/><div>
      <h1>Phòng khám thuật toán</h1>
      <p>Chỉ cần một đầu vào cho kết quả sai để bác bỏ một lời giải.</p>
    </div></header>
    <div className="cx-picker"><select id="cx-case" aria-label="Chọn ca thuật toán" value={index} onChange={e=>set(+e.target.value)}>
      {cases.map((item,i)=><option value={i} key={item.id}>{done.includes(item.id)?"✓ ":""}{i+1}. {item.title} · {item.level}</option>)}
    </select><small>Tự tìm được {done.length}/{cases.length} ca{temporary?" · Lưu tạm":""}</small></div>
    <Investigation key={c.id} c={c} record={record} next={next}/>
    <p>Bíp tìm giúp sẽ không tính điểm tự tìm trong lượt này. Mỗi ca dùng hai thuật toán có sẵn, chạy trực tiếp trên máy.</p>
    <nav><a href="/bai-hoc/hsg11-phan-vi-du-bac-bo-quy-tac/">Cách tìm phản ví dụ</a><a href="/mo-phong/tham-lam-doi-tien/">Thử đổi tiền</a><a href="/phong-kham/">Sửa mã Python →</a></nav>
  </div>
}
