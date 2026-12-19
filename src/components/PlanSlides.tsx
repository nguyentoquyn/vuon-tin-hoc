import {useEffect, useRef, useState} from "react";
import type {ClassItem, Plan} from "../lib/classPlan";
import {quizBank} from "../lib/classQuiz";
import "./plan-slides.css";
import "./projection.css";

function instruction({url,kind}:ClassItem){
  if(kind==="Khởi động")return "Suy nghĩ riêng, rồi đối chiếu dự đoán với bạn bên cạnh.";
  if(kind==="Cuối tiết")return "Mỗi nhóm chọn một bạn trình bày. Nhóm khác đặt một câu hỏi.";
  if(url.includes("/logic-studio/"))return "Đổi một đầu vào và dự đoán đèn nào sẽ sáng.";
  if(url.includes("/sql-studio/"))return "Dự đoán những dòng được chọn rồi chạy truy vấn.";
  if(url.includes("/data-studio/"))return "Chọn biểu đồ và dùng một con số để giải thích nhận xét của nhóm.";
  if(url.includes("/web-studio/"))return "Đổi một chi tiết trong mã rồi đối chiếu với trang xem trước.";
  if(url.includes("/san-choi-python/"))return "Dự đoán kết quả, chạy chương trình rồi thử một đầu vào khác.";
  if(url.includes("/phan-vi-du/"))return "Tìm một bộ dữ liệu nhỏ khiến lời giải sai.";
  if(url.includes("/phong-kham/"))return "Khoanh dòng gây lỗi, sửa và kiểm tra lại với dữ liệu ban đầu.";
  if(url.includes("/doc-ma/"))return "Theo dõi giá trị của từng biến trước khi đoán kết quả.";
  if(url.includes("/mo-phong/"))return "Dự đoán bước tiếp theo, rồi chạy thử để kiểm chứng.";
  if(url.includes("/tro-choi/")||url.includes("/game/"))return "Chọn một cách làm và giải thích vì sao bạn chọn cách đó.";
  if(url.includes("/cheatsheet/"))return "Chọn một quy tắc và minh họa bằng ví dụ của bạn.";
  return "Tìm ý chính và giải thích lại bằng một ví dụ.";
}

type Props={plan:Plan;items:Map<string,ClassItem>;onClose:()=>void};
type Clock={left:number;until?:number};
const remaining=(c:Clock)=>c.until===undefined?c.left:Math.max(0,c.until-Date.now());
const digits=(n:number)=>String(n).padStart(2,"0");

export default function PlanSlides({plan,items,onClose}:Props){
  const dialog=useRef<HTMLDialogElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const heading=useRef<HTMLHeadingElement>(null);
  const [index,setIndex]=useState(0);
  const [shown,reveal]=useState(false);
  const [full,setFull]=useState(false);
  const [notice,notify]=useState("");
  const [clocks,setClocks]=useState<Clock[]>(()=>plan.steps.map(s=>({left:s.minutes*60000})));
  const [,tick]=useState(0);
  const step=plan.steps[index];
  const item=step&&items.get(step.id);
  const number=index-plan.steps.length;
  const quiz=quizBank.find(q=>q.id===plan.quiz?.[number]);
  const length=plan.steps.length+(plan.quiz?.length??0);
  const clock=clocks[index];
  const seconds=clock?Math.ceil(remaining(clock)/1000):0;
  const running=clock?.until!==undefined&&seconds>0;
  function update(next:Clock){
    setClocks(rows=>rows.map((row,i)=>i===index?next:row));
  }
  function go(next:number){
    if(next<0||next>=length||next===index)return;
    if(clock)update({left:remaining(clock)});
    reveal(false);
    setIndex(next);
  }
  useEffect(()=>{
    const node=dialog.current!;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";
    node.showModal();
    const sync=()=>setFull(document.fullscreenElement===stage.current);
    const cover=()=>{if(document.hidden)reveal(false)};
    document.addEventListener("visibilitychange",cover);
    document.addEventListener("fullscreenchange",sync);
    return ()=>{
      document.removeEventListener("visibilitychange",cover);
      document.removeEventListener("fullscreenchange",sync);
      document.body.style.overflow=previous;
      node.close();
    };
  },[]);
  useEffect(()=>{
    heading.current?.focus({preventScroll:true});
    if(stage.current)stage.current.scrollTop=0;
  },[index]);
  useEffect(()=>{
    if(!running)return;
    const refresh=()=>tick(value=>value+1);
    const interval=window.setInterval(refresh,500);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{
      clearInterval(interval);
      document.removeEventListener("visibilitychange",refresh);
    };
  },[running]);
  async function fullscreen(){
    notify("");
    try{
      if(full)await document.exitFullscreen();
      else await stage.current?.requestFullscreen();
    }catch{notify("Trình duyệt chưa cho phép toàn màn hình. Bạn vẫn có thể trình chiếu ở đây.")}
  }
  return <dialog className="plan-slides" ref={dialog} aria-labelledby="ps-heading"
    onCancel={e=>{e.preventDefault();onClose()}}
    onKeyDown={e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target instanceof HTMLSelectElement)return;
      if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
        e.preventDefault();
        go(index+(e.key==="ArrowRight"?1:-1));
      }
    }}>
    <div className="ps-stage" ref={stage}>
      <header className="ps-row">
        <b>{item?"Hoạt động "+(index+1)+" / "+plan.steps.length:"Cùng kiểm tra"}</b>
        <select aria-label="Chuyển hoạt động hoặc câu hỏi" value={index} onChange={e=>go(Number(e.target.value))}>
          {plan.steps.map((s,i)=><option key={i} value={i}>{i+1}. {items.get(s.id)?.title}</option>)}
          {plan.quiz?.map((id,i)=><option key={id} value={plan.steps.length+i}>Phiếu cuối tiết · Câu {i+1}</option>)}
        </select>
        {document.fullscreenEnabled&&<button onClick={fullscreen}>{full?"Thu nhỏ":"Toàn màn hình"}</button>}
        <button onClick={onClose}>Đóng</button>
      </header>
      {notice&&<p role="status">{notice}</p>}
      <div className="ps-body">
        <span className="ps-tag">{item?item.kind+" · "+step.minutes+" phút":quiz&&"Câu "+(number+1)+" · "+quiz.topic}</span>
        <h2 id="ps-heading" tabIndex={-1} ref={heading}>{item?.title??quiz?.prompt}</h2>
        {item&&<>
          <p className="ps-task">{instruction(item)}</p>
          <div className="ps-time" role="timer" data-low={seconds<=60}>
            {digits(Math.floor(seconds/60))}:{digits(seconds%60)}
            <span aria-hidden="true" className="ps-left"><i style={{transform:`scaleX(${seconds/(step.minutes*60)})`}}/></span>
          </div>
          <span role="status">{seconds===0?"Hết giờ hoạt động":""}</span>
          <div className="ps-row">
            <button className="ps-primary" disabled={!seconds} onClick={()=>update(running?
              {left:remaining(clock)}:{left:clock.left,until:Date.now()+clock.left})}>
              {running?"Tạm dừng":seconds&&clock.left<step.minutes*60000?"Tiếp tục":"Bắt đầu"}
            </button>
            <button onClick={()=>update({left:step.minutes*60000})}>Đặt lại</button>
            <a target="_blank" rel="noopener" href={item.url}>Mở học liệu ↗</a>
          </div>
        </>}
        {quiz&&<>
          <ol className="ps-choices">
            {quiz.options.map((text,i)=><li key={i} data-correct={shown&&i===quiz.answer||undefined}>
              <b>{"ABCD"[i]}</b><span>{text}</span>{shown&&i===quiz.answer&&" ✓"}
            </li>)}
          </ol>
          <button className="ps-primary" aria-expanded={shown} onClick={()=>reveal(!shown)}>{shown?"Ẩn đáp án":"Hiện đáp án"}</button>
          <div role="status">{shown&&<p className="ps-why">Đáp án {"ABCD"[quiz.answer]} · {quiz.why}</p>}</div>
        </>}
      </div>
      <footer className="ps-row">
        <button disabled={!index} onClick={()=>go(index-1)}>← Trước</button>
        <div className="ps-count">
          <span>{index+1} / {length}</span>
          <progress max={length} value={index+1} aria-label="Tiến độ trình chiếu"/>
        </div>
        {index+1===length?<button onClick={onClose}>Kết thúc</button>:<button onClick={()=>go(index+1)}>Tiếp →</button>}
      </footer>
    </div>
  </dialog>;
}
