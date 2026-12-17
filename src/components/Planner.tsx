import { useEffect, useState } from "react";
import { normalize } from "../lib/catalogFilters";
import {
  decodePlan,
  encodePlan,
  draftKey,
  limit,
  type Plan,
  type ClassItem,
} from "../lib/classPlan";
import "./planner.css";
import PlanSlides from "./PlanSlides";
import TemplateShelf from "./TemplateShelf";
import {materialize,type Template} from "../lib/teacherTemplates";
import {Assignment,TeacherDesk} from "./Assignment";

export default function Planner() {
  const [catalog, load] = useState<ClassItem[]>();
  const [sharedHash,updateHash]=useState("");
  useEffect(()=>{
    function sync(){updateHash(location.hash.startsWith("#v1")?location.hash:"")}
    sync();
    window.addEventListener("hashchange",sync);
    return ()=>window.removeEventListener("hashchange",sync);
  },[]);
  useEffect(
    () => load(JSON.parse(document.getElementById("plan-data")!.textContent!)),
    [],
  );
  if (!catalog) return <p>Đang chuẩn bị học liệu…</p>;
  return <Desk key={sharedHash} catalog={catalog} />;
}
function Desk({ catalog }: { catalog: ClassItem[] }) {
  const [{items,samples}]=useState(()=>{
    const items=new Map(catalog.map(x=>[x.id,x]));
    const templates:Template[]=JSON.parse(document.getElementById("template-data")!.textContent!);
    const samples=templates.map(t=>({...t,plan:materialize(t,items)}));
    return {items,samples};
  });
  const [presenting,setPresenting]=useState(false);
  const [search] = useState(() =>
    catalog.map((x) => normalize(x.title + " " + x.id.replaceAll("-", " "))),
  );
  const [shared] = useState(() => location.hash.startsWith("#v1"));
  const [view, viewAs] = useState(shared);
  const [error, report] = useState("");
  const [message, tell] = useState("");
  const [plan, set] = useState<Plan>(() => {
    const empty = { title: "", steps: [] };
    if (shared) return decodePlan(location.hash, items) ?? empty;
    try {
      return decodePlan(localStorage.getItem(draftKey) || "", items) ?? empty;
    } catch {
      return empty;
    }
  });
  const [query, filter] = useState("");
  const [kind, choose] = useState("");
  const [grade, pick] = useState(0);
  const [page, more] = useState(1);
  const ids = new Set(plan.steps.map((s) => s.id));
  const lessons = new Set(
    plan.steps.map((s) => items.get(s.id)?.lesson).filter(Boolean),
  );
  const words = normalize(query).trim().split(/\s+/);
  const matches = catalog.filter(
    (x, i) =>
      !ids.has(x.id) &&
      (!kind || x.kind === kind) &&
      (!grade || x.grades.includes(grade)) &&
      words.every((w) => search[i].includes(w)),
  );
  const related = matches.filter((x) => x.lesson && lessons.has(x.lesson));
  const results = [
    ...related,
    ...matches.filter((x) => !x.lesson || !lessons.has(x.lesson)),
  ];
  const duration = plan.steps.reduce((a, b) => a + b.minutes, 0);
  function add(id: string) {
    if (ids.has(id)) return;
    if (plan.steps.length >= limit) {
      tell("Đã đủ " + limit + " mục. Hãy bỏ bớt một mục trước khi thêm.");
      return;
    }
    set({ ...plan, steps: [...plan.steps, { id, minutes: 10 }] });
    tell("Đã thêm " + items.get(id)!.title);
  }
  useEffect(() => {
    if (shared) return;
    const id = new URLSearchParams(location.search).get("them");
    if (id && items.has(id)) {
      add(id);
      history.replaceState(null, "", location.pathname);
    }
  }, []);
  useEffect(() => {
    const hash = encodePlan(plan);
    if (!shared)
      try {
        localStorage.setItem(draftKey, hash);
      } catch {
        report(
          "Không thể lưu bản nháp trên thiết bị này. Hãy sao chép liên kết trước khi rời trang.",
        );
      }
    const share = document.querySelector<HTMLElement>(".plan-share")!;
    share.hidden = !plan.steps.length;
    const trigger = share.querySelector<HTMLElement>("[data-class-share]");
    if (trigger)
      trigger.dataset.shareUrl = location.origin + location.pathname + hash;
    window.dispatchEvent(
      new CustomEvent("vt-class-share", {
        detail: { url: location.origin + location.pathname + hash },
      }),
    );
  }, [plan]);
  function goTo(selector:string){
    const el=document.querySelector<HTMLElement>(selector)??document.getElementById("giao-bai");
    if(!el)return;
    if(el.tabIndex<0)el.tabIndex=-1;
    el.focus({preventScroll:true});
    el.scrollIntoView({block:"center"});
  }
  function shift(i: number, j: number) {
    const steps = plan.steps.slice();
    const [s] = steps.splice(i, 1);
    if (j >= 0) steps.splice(j, 0, s);
    set({ ...plan, steps });
  }
  if (shared && !plan.steps.length)
    return (
      <p>
        Liên kết tiết học không hợp lệ hoặc học liệu đã thay đổi.{" "}
        <a href="/tiet-hoc/">Mở bàn soạn</a>
      </p>
    );
  return (
    <>
    {!view&&<nav className="lesson-flow" aria-label="Điều hành tiết học">
      <div><strong>{plan.steps.length?"Tiết học của bạn":"Bắt đầu tiết học"}</strong>
        <small>{plan.steps.length} hoạt động · {plan.steps.reduce((sum,s)=>sum+s.minutes,0)} phút · {plan.quiz?.length??0} câu</small>
      </div>
      <button onClick={()=>document.querySelector<HTMLInputElement>(".planner input[type=search]")?.focus()}>① Chọn bài</button>
      <button disabled={!plan.steps.length} onClick={()=>setPresenting(true)}>② Chiếu nhiệm vụ</button>
      <button onClick={()=>goTo("#giao-bai")}>③ Giao bài</button>
      <button disabled={!plan.steps.length} onClick={()=>goTo(".as-drop")}>④ Nhận bài</button>
      <button onClick={()=>goTo("#giao-bai input[type=file]")}>Mở tệp của thầy cô</button>
    </nav>}
    {!view&&<TemplateShelf samples={samples} items={items} apply={set} hasDraft={!!(plan.steps.length||plan.quiz?.length||plan.title)}/>}
    {presenting&&<PlanSlides plan={plan} items={items} onClose={()=>setPresenting(false)}/>}
    <div className="planner" data-view={view}>
      <section className="plan-card">
        {view ? (
          <h2>{plan.title || "Tiết học Tin học"}</h2>
        ) : (
          <label>
            Tên tiết học
            <input
              maxLength={80}
              placeholder="Ví dụ · Tìm kiếm trên dãy"
              value={plan.title}
              onChange={(e) => set({ ...plan, title: e.target.value })}
            />
          </label>
        )}
        <div className="plan-time">
          <b>
            {plan.steps.length} hoạt động · {duration} phút
          </b>
          {!shared && (
            <button disabled={!plan.steps.length} onClick={() => viewAs(!view)}>
              {view ? "Quay lại soạn" : "Xem như học sinh"}
            </button>
          )}
        </div>
        <ol>
          {plan.steps.map(({ id, minutes }, i) => {
            const item = items.get(id)!;
            return (
              <li key={id}>
                <span className="plan-number">{i + 1}</span>
                <div>
                  <small>
                    {item.kind} · {minutes} phút
                  </small>
                  <a href={item.url} target="_blank" rel="noopener">
                    {item.title} ↗
                  </a>
                  {!view && (
                    <div className="plan-controls">
                      <select
                        aria-label={"Số phút cho " + item.title}
                        value={minutes}
                        onChange={(e) =>
                          set({
                            ...plan,
                            steps: plan.steps.map((s, j) =>
                              i === j
                                ? { ...s, minutes: Number(e.target.value) }
                                : s,
                            ),
                          })
                        }
                      >
                        {Array.from({ length: 99 }, (_, n) => (
                          <option key={n} value={n + 1}>
                            {n + 1} phút
                          </option>
                        ))}
                      </select>
                      <button
                        aria-label={"Đưa lên " + item.title}
                        disabled={!i}
                        onClick={() => shift(i, i - 1)}
                      >
                        ↑
                      </button>
                      <button
                        aria-label={"Đưa xuống " + item.title}
                        disabled={i === plan.steps.length - 1}
                        onClick={() => shift(i, i + 1)}
                      >
                        ↓
                      </button>
                      <button
                        aria-label={"Bỏ " + item.title}
                        onClick={() => shift(i, -1)}
                      >
                        Bỏ
                      </button>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        {!plan.steps.length && (
          <p>
            Chọn một bài để bắt đầu. Game, mô phỏng và phiếu cùng bài sẽ được
            gợi ý trước.
          </p>
        )}
        <p className="plan-note">
          {view
            ? "Mở từng mục trong thẻ mới, sau đó quay lại đây để học tiếp."
            : "Chọn học liệu rồi thêm phiếu cuối tiết bên dưới. Liên kết chứa tên tiết, hoạt động và mã câu hỏi. Không nhập thông tin cá nhân."}
        </p>
        {error && <p role="alert">{error}</p>}
        {plan.steps.length > 0 && (
          <div className="plan-controls">
            {!view&&<button className="plan-show" onClick={()=>setPresenting(true)}>Trình chiếu</button>}
            <button onClick={() => window.print()}>In kế hoạch</button>
            {!view&&<a href="#giao-bai">Phiếu cuối tiết ↓</a>}
          </div>
        )}
      </section>
      {!view && (
        <section className="plan-card">
          <h2>Chọn học liệu</h2>
          <input
            type="search"
            placeholder="Tìm bài, Game, mô phỏng…"
            aria-label="Tìm học liệu cho tiết học"
            value={query}
            onChange={(e) => {
              tell("");
              filter(e.target.value);
              more(1);
            }}
          />
          <div className="plan-controls">
            <select
              aria-label="Lớp"
              onChange={(e) => {
                pick(Number(e.target.value));
                more(1);
              }}
            >
              <option value="0">Tất cả lớp</option>
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i} value={i + 3}>
                  Lớp {i + 3}
                </option>
              ))}
            </select>
            <select
              aria-label="Loại học liệu"
              onChange={(e) => {
                choose(e.target.value);
                more(1);
              }}
            >
              <option value="">Tất cả loại</option>
              {[...new Set(catalog.map((x) => x.kind))].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </div>
          <p role="status">
            {message || "Tìm thấy " + results.length + " học liệu"}
          </p>
          {!results.length && <p>Thử bỏ bộ lọc hoặc tìm từ ngắn hơn.</p>}
          {results.slice(0, page * 10).map((item) => (
            <button
              className="plan-add"
              key={item.id}
              onClick={() => add(item.id)}
            >
              <span>
                <small>
                  {related.includes(item) ? "Cùng bài · " : ""}
                  {item.kind} · Lớp {item.grades.join(", ")}
                </small>
                {item.title}
              </span>
              <b>＋</b>
            </button>
          ))}
          {results.length > page * 10 && (
            <button onClick={() => more(page + 1)}>Xem thêm</button>
          )}
        </section>
      )}
    </div>
    {view?plan.quiz?.length?<Assignment key={encodePlan(plan)} plan={plan} items={items}/>:null:
      <TeacherDesk plan={plan} items={items} set={set}/>}
    </>
  );
}
