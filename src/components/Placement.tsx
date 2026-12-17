import {useEffect,useRef,useState} from "react";
import {questions,placementKey,validAnswers,evaluate} from "../lib/placement";
import ClinicBip from "./ClinicBip";

export default function Placement(){
  const [answers,set]=useState<string[]>([]);
  const [ready,init]=useState(false);
  const [started,start]=useState(false);
  const [temp,warn]=useState(false);
  const [pick,choose]=useState("");
  const title=useRef<HTMLHeadingElement>(null);
  useEffect(()=>{
    try{
      const saved=JSON.parse(localStorage.getItem(placementKey)??"[]");
      if(validAnswers(saved))set(saved);
    }catch{warn(true)}
    init(true);
  },[]);
  const n=answers.length,q=questions[n],scores=evaluate(answers);
  const plan=scores.filter(s=>s.score<3);
  function focus(){requestAnimationFrame(()=>title.current?.focus())}
  function update(next:string[],selection=""){
    set(next);choose(selection);focus();
    try{
      if(next.length)localStorage.setItem(placementKey,JSON.stringify(next));
      else localStorage.removeItem(placementKey);
      warn(false);
    }catch{warn(true)}
  }
  const order=q?.answer.length===3;
  function move(from:number,to:number){
    if(to<0||to>=pick.length)return;
    const list=pick.split("");
    list.splice(to,0,...list.splice(from,1));
    choose(list.join(""));
  }
  return <section className="placement">
    <header><ClinicBip pose={!q?"finish":!started?"hello":pick?"focus":"think"} signal={n}/><div>
      <small>{!q?"Kết quả đầu vào":started?"Câu "+(n+1)+"/15 · "+scores[Math.floor(n/3)].title:"Python · 5–10 phút"}</small>
      <h1 ref={title} tabIndex={-1}>{!q?"Lộ trình của bạn":started?q.prompt:"Bắt đầu từ đâu cùng Bíp?"}</h1>
    </div></header>
    {temp&&<p role="alert">Chưa lưu được trên máy. Hãy hoàn thành trong lần mở này.</p>}
    {!q?<div>
      <p>Đúng {scores.reduce((sum,s)=>sum+s.score,0)}/15 câu · {answers.filter(a=>a==="?").length} câu bỏ qua. Đây là gợi ý từ một bài thử ngắn.</p>
      {scores.map(s=><div className="skill" key={s.slug}><span>{s.title}</span><progress max={3} value={s.score} aria-label={s.title}/><b>{s.score}/3</b></div>)}
      <div className="placement-route">
        <p>{temp?"Bản đồ chưa nhận được kết quả. Bạn vẫn có thể chọn bài bên dưới.":plan.length?"Bíp kết hợp kết quả này với các bài bạn đã hoàn thành để gợi ý điểm bắt đầu trên bản đồ.":"Bạn đã trả lời đúng cả năm nhóm. Thử khám phá một nhánh mới trên bản đồ."}</p>
        <a href="/ban-do/" className="primary">Xem bản đồ kiến thức cùng Bíp →</a>
      </div>
      <h2>{plan.length?"Ôn theo thứ tự này":"Thử sức với bài khó hơn"}</h2>
      {plan.length?<ol>{plan.map(s=><li key={s.slug}><a href={"/bai-hoc/"+s.slug+"/"}>{s.title} →</a> {s.tip}</li>)}</ol>:<p><a href="/thi-thu/">Vào phòng thi thử HSG và ICPC →</a></p>}
      <p><a href={scores[4].score<3?"/mo-phong/tim-kiem/":"/luyen-python/"}>{scores[4].score<3?"Thử mô phỏng tìm kiếm":"Luyện Python"} →</a></p>
      <details><summary>Xem lời giải 15 câu</summary>{questions.map((item,i)=>{
        const show=(value:string)=>value==="?"?"Bỏ qua":value.split("").map(v=>item.choices[Number(v)]).join(" → ");
        return <article key={i}><strong>{i+1}. {item.prompt}</strong>
          {item.code&&<pre>{item.code}</pre>}
          <p>{answers[i]===item.answer?"✓ Đúng":"Bạn chọn "+show(answers[i])}</p>
          <b>Đáp án · {show(item.answer)}</b><p>{item.why}</p></article>
      })}</details>
    </div>:!started?<>
      <p>Đọc mã, sửa lỗi và xếp các bước qua 15 câu ngắn. Bíp sẽ gợi ý bài học từ những câu bạn chưa chắc.</p>
      <p>Đánh giá tự chọn, không tính giờ. Trình duyệt lưu các câu đã xác nhận trên máy này.</p>
      <div className="placement-start">
      <button className="primary" disabled={!ready} onClick={()=>{start(true);focus()}}>{n?"Tiếp tục câu "+(n+1):"Bắt đầu"}</button>
      <a href="/ban-do/">{n?"Để sau, mở bản đồ":"Bỏ qua đánh giá, mở bản đồ"} →</a>
      </div>
    </>:<>
      <progress max={15} value={n} aria-label="Số câu đã trả lời"/>
      {q.code&&<pre>{q.code}</pre>}
      {order&&<p>Chọn từng dòng theo thứ tự. Kéo để đổi chỗ hoặc dùng ↑ ↓.</p>}
      <div key={n} className="picks">
        {(order?[...pick,...["0","1","2"].filter(v=>!pick.includes(v))]:["0","1","2"]).map(v=>{
          const pos=pick.indexOf(v);
          return <div key={v} data-pos={pos} onPointerDown={e=>{
            if(!order||pos<0||!(e.target as Element).closest(".grip"))return;
            e.currentTarget.setPointerCapture(e.pointerId);
          }} onPointerUp={e=>{
            if(!e.currentTarget.hasPointerCapture(e.pointerId)||!order||pos<0)return;
            const row=document.elementFromPoint(e.clientX,e.clientY)?.closest<HTMLElement>("[data-pos]");
            if(row)move(pos,Number(row.dataset.pos));
          }}>
            {order&&pos>=0&&<span className="grip" aria-hidden="true">⠿ {pos+1}</span>}
            <button aria-pressed={pos>=0} onClick={()=>choose(!order?v:pos<0?pick+v:pick.replace(v,""))}><code>{q.choices[Number(v)]}</code></button>
            {order&&pos>=0&&[-1,1].map(d=><button key={d} disabled={pos+d<0||pos+d>=pick.length} aria-label={(d<0?"Đưa lên ":"Đưa xuống ")+q.choices[Number(v)]} onClick={()=>move(pos,pos+d)}>{d<0?"↑":"↓"}</button>)}
          </div>
        })}
      </div>
      <footer>
        {n>0&&<button onClick={()=>update(answers.slice(0,-1),answers[n-1]==="?"?"":answers[n-1])}>Quay lại</button>}
        <button onClick={()=>update([...answers,"?"])}>Chưa biết</button>
        <button className="primary" disabled={pick.length!==q.answer.length} onClick={()=>update([...answers,pick])}>{n===14?"Xem kết quả":"Tiếp theo"}</button>
      </footer>
      <a className="placement-pause" href="/ban-do/">Tạm dừng và mở bản đồ →</a>
      <p>{temp?"Nếu rời trang, bạn có thể mất câu trả lời chưa lưu.":n?"Đã lưu "+n+" câu. Lần sau bạn tiếp tục từ câu "+(n+1)+".":"Bạn có thể quay lại làm từ câu đầu."}</p>
    </>}
    {n>0&&<button onClick={()=>{if(confirm("Xóa lượt đánh giá này và bắt đầu lại?")){update([]);start(false)}}}>Làm lại từ đầu</button>}
    <p><a href="/goc-hoc-tap/">Góc học tập</a> · <a href="/ngoai-tuyen/">Tải học liệu để ôn ngoại tuyến</a></p>
  </section>
}
