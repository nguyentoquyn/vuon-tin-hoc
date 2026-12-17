import {workshops,type Workshop} from "../lib/workshopData";
import type {PlayProject} from "../lib/playProjects";
import ClinicBip from "./ClinicBip";
import "./workshop.css";

type Draft=Omit<PlayProject,"id"|"updated">;
export function WorkshopCatalog({projects,select}:{projects:PlayProject[],select:(project:Draft)=>void}){
  return <section className="ws-catalog" aria-label="Phòng thực hành dự án">
    <h2>Phòng thực hành dự án</h2>
    <p>Chọn sản phẩm, viết từng phần rồi kiểm tra cùng Bíp. Lưu dự án để tiếp tục trên máy này.</p>
    <div className="ws-cards">{workshops.map((w,i)=>{
      const saved=projects.find(p=>p.workshop?.id===w.id);
      return <article key={w.id}>
        <small>0{i+1} · {w.level}</small>
        <h3>{w.name}</h3>
        <p>{w.goal}</p>
        <div className="studio-row">
          {saved&&<button onClick={()=>select(saved)} title={saved.name}>{saved.workshop?.completed===3?"Xem sản phẩm":"Tiếp tục"} · {saved.workshop?.completed}/3</button>}
          <button className="studio-new" onClick={()=>select({name:w.name,code:w.starter,input:w.steps[0].tests[0][0],workshop:{id:w.id,completed:0}})}>
            {saved?"Tạo bản mới":"Bắt đầu →"}
          </button>
        </div>
      </article>;
    })}</div>
  </section>
}

export function WorkshopBrief({guide,completed}:{guide:Workshop,completed:number}){
  const step=guide.steps[completed];
  return <section className="ws-brief" tabIndex={-1} aria-label={guide.name}>
    <ol>{guide.steps.map((s,i)=><li key={i} aria-current={i===completed?"step":undefined} data-done={i<completed}>
      <b>{i<completed?"✓":i+1}</b>{s.title}
    </li>)}</ol>
    {step?<div className="ws-task">
      <div>
        <small>{completed>0?"✓ Đạt chặng "+completed+" · ":""}Chặng {completed+1}/3</small>
        <h2>{step.title}</h2>
        <p>{guide.goal}</p>
        <strong>{step.task}</strong>
        {completed>0&&<details><summary>Yêu cầu đã hoàn thành</summary>
          {guide.steps.slice(0,completed).map(s=><p key={s.title}>{s.task}</p>)}
        </details>}
        <details><summary>Gợi ý của Bíp</summary><p>{step.hint}</p>
          <details><summary>Đối chiếu với một cách làm</summary><pre>{step.solution}</pre></details>
        </details>
      </div>
      <div className="ws-example"><small>Nhập thử</small><pre>{step.tests[0][0]}</pre>
        <small>Cần in</small><pre>{step.tests[0][1]}</pre>
      </div>
    </div>:<div className="ws-finish">
      <ClinicBip pose="celebrate"/>
      <div><h2>Đã vượt 3 chặng!</h2><p>{guide.extension}</p>
      <strong>Lưu dự án để giữ tiến độ hoặc tải .py để mang sản phẩm về máy.</strong></div>
    </div>}
  </section>
}
