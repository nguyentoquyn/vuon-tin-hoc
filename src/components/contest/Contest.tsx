import { keepBoardFocus } from "../gameKeyboard";
import { recordCard } from "../../lib/recallDeck";
import { contestCard } from "../../lib/game/recall";
import { useRef, useState, type CSSProperties } from "react";
import type { GameProfile } from "../../lib/game/progress";
import { contestPath, contestUrl, scoreChallenge, scoreKey } from "../../lib/game/contest";
import type { CommitGame } from "../GamePlay";
import ClassTools from "../GameClassTools";
import { BipFace } from "../GameMarks";
import { cabinets, groups, Cover, type Cabinet } from "./Cover";
import { MoveTray } from "./MoveTray";
import { MachineMark } from "./MachineMark";
import { games } from "./games";
// Only ship these cabinets' styles with the lazy contest module.
import layoutCss from "./contest.css?inline";
import graphCss from "./graph.css?inline";
import optimizeCss from "./optimize.css?inline";
import sequenceCss from "./sequence.css?inline";
import networksCss from "./networks.css?inline";
import stringsCss from "./strings.css?inline";
import dynamicCss from "./dynamic.css?inline";
import mathCss from "./math.css?inline";
import SortingCss from "./sorting.css?inline";
import RoutesCss from "./routes.css?inline";
import PlansCss from "./plans.css?inline";
import StructuresCss from "./structures.css?inline";
const styles = [SortingCss,RoutesCss,PlansCss,StructuresCss,networksCss,stringsCss,dynamicCss,mathCss,layoutCss, graphCss, optimizeCss, sequenceCss].join("\n");

type Props = { profile: GameProfile; commit: CommitGame; params: URLSearchParams };
const palette = ["#82dbff","#a2f0bb","#ffc979","#9dceff","#efb7ff","#ffad98","#84ecdb","#ffd28e","#84d9ff","#c8acff","#82f3c5"];
const color = (group:number) => ({"--beam":palette[group]} as CSSProperties);
const count = cabinets.reduce((sum,[id])=>sum+games[id].levels.length,0);
function best(profile: GameProfile, id: string, index: number) {
  return Math.min(3,profile.arcade[scoreKey(id,index)] ?? 0);
}
function progress(profile: GameProfile,id:string) {
  return games[id].levels.map((_,i)=>best(profile,id,i));
}

export default function Contest({params,profile,commit}: Props) {
  return <><style>{styles}</style><Arena params={params} profile={profile} commit={commit}/></>;
}

const normalize = (s:string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replaceAll("đ","d").replace(/[^a-z0-9]+/g," ").trim();

function Arena({params,profile,commit}: Props) {
  const [query,setQuery] = useState("");
  const [unfinished,setUnfinished] = useState(false);
  const machine = cabinets.find(([id])=>id===params.get("may"));
  const index = Number(params.get("man") ?? 1)-1;
  if (machine && Number.isInteger(index) && games[machine[0]].levels[index]) {
    return <Round key={scoreKey(machine[0],index)} machine={machine} index={index} profile={profile} commit={commit} />;
  }
  const results = cabinets.flatMap(([id])=>progress(profile,id));
  const words = normalize(query).split(" ");
  const visible = cabinets.filter(([id,g,title,subject,summary])=>{
    if(unfinished && !progress(profile,id).includes(0)) return false;
    const haystack=normalize([groups[g],title,subject,summary,id,games[id].lesson].join(" "));
    return words.every(word=>haystack.includes(word));
  });
  const sections=groups.map((name,g)=>({name,g,items:visible.filter(card=>card[1]===g)})).filter(section=>section.items.length);
  return <div className="ct-room">
    <header className="ct-hero">
      <div><a href="/game/arcade/">← Arcade</a>
        <h1>Đấu trường thuật toán</h1>
        <p>THPT · HSG · ICPC &nbsp; / &nbsp; {cabinets.length} máy · {count} màn</p>
      </div>
      <div className="ct-score"><span>★ {results.reduce((a,b)=>a+b,0)}</span>
        <strong>{results.filter(Boolean).length} / {count} màn</strong>
        <progress aria-label="Số màn đã hoàn thành" value={results.filter(Boolean).length} max={count}/>
      </div>
    </header>
    {params.has("may") && <p role="alert">Không tìm thấy màn này. Chọn một máy bên dưới để chơi.</p>}
    <div className="ct-find">
      <input type="search" aria-label="Tìm máy theo thuật toán" placeholder="Tìm máy, ví dụ KMP, DP, mã Gray…" value={query} onChange={e=>setQuery(e.target.value)}/>
      <label><input type="checkbox" checked={unfinished} onChange={e=>setUnfinished(e.target.checked)}/> Còn màn chưa qua</label>
      <span role="status">{visible.length} máy</span>
      {(query || unfinished)&&<button onClick={()=>{setQuery("");setUnfinished(false)}}>Xóa lọc</button>}
    </div>
    <nav aria-label="Nhóm thuật toán" className="ct-links">
      {sections.map(({name,g})=><a key={name} style={color(g)} href={contestPath+"#nhom-"+g}>{name}</a>)}
    </nav>
    {sections.map(({name,g,items})=><section key={name} className="ct-group" style={color(g)}>
      <h2 id={"nhom-"+g} tabIndex={-1}>{name}</h2>
      <div className="ct-grid">{items.map(([id,,title,subject,summary])=>{
        const scores=progress(profile,id);
        const next=scores.indexOf(0);
        return <a className="ct-machine" key={id} href={contestUrl(id,Math.max(0,next))}>
          <div className="ct-glass"><Cover id={id}/></div>
          <small><MachineMark id={id}/>{subject}</small><h3>{title}</h3><p>{summary}</p>
          <div className="ct-ticket"><span>{scores.filter(Boolean).length}/{scores.length} màn</span>
            <b>{next<0?"Chơi lại":scores.some(Boolean)?"Tiếp tục":"Vào máy"} →</b></div>
        </a>;
      })}</div>
    </section>)}
  </div>;
}

function Round({machine,index,profile,commit}: {machine:Cabinet; index:number; profile:GameProfile; commit:CommitGame}) {
  const [id,group,name,subject]=machine;
  const desk = useRef<HTMLDivElement>(null);
  function focusAfter(selector: string) {
    requestAnimationFrame(() => desk.current?.querySelector<HTMLElement>(selector)?.focus());
  }
  const {levels,lesson,sheet,simulation}=games[id];
  const {title,prompt,solution,check,Board,hint,explain}=levels[index];
  const initial=id==="cua-so"?[0]:[];
  const [turn,setTurn]=useState(0);
  const [history,setHistory]=useState<number[][]>([initial]);
  const [feedback,setFeedback]=useState<{correct:boolean;message:string}>();
  const [hinted,setHinted]=useState(false);
  const [missed,setMissed]=useState(false);
  const [revealed,setRevealed]=useState(false);
  const [demo,setDemo]=useState(false);
  const [saving,setSaving]=useState(false);
  const [saveError,setSaveError]=useState(false);
  const [epoch,setEpoch]=useState(0);
  const moves=history[history.length-1];
  const solved=!!feedback?.correct;
  const stars=revealed?1:hinted||missed?2:3;
  const url=contestUrl(id,index);
  const next=levels.findIndex((_,i)=>i!==index&&!best(profile,id,i));
  function edit(next:number[]) {
    if (demo||solved||saving) return;
    setFeedback(undefined);
    setTurn(n=>n+1);
    setHistory(old=>[...old.slice(-39),next]);
  }
  async function submit(keyboard:boolean){
    if (demo||solved||saving) return;
    const verdict=check(moves);
    document.dispatchEvent(new CustomEvent("vt-value",{detail:verdict.correct?"arena-pass":"arena-miss"}));
    recordCard(contestCard(id,index,name,levels[index]),verdict.correct?"remember":"miss");
    if (!verdict.correct) {
      setFeedback(verdict);setMissed(true);
      if(keyboard)focusAfter(".ct-verdict");
      return;
    }
    setSaving(true);
    try {
      const result=await commit(latest=>scoreChallenge(latest,id,index,stars,new Date()));
      setSaveError(result.status!=="local");
    } catch { setSaveError(true); }
    finally {
      setSaving(false);
      setFeedback(verdict);
      if(keyboard && document.activeElement===document.body)focusAfter(".ct-verdict");
    }
  }
  function reset(){
    setTurn(0);setHistory([initial]);setFeedback(undefined);setDemo(false);setEpoch(e=>e+1);
    if(solved){setMissed(false);setHinted(false);setRevealed(false);setSaveError(false)}
  }
  const following=index+1<levels.length?index+1:next;
  return <div className="ct-room" style={color(group)} data-machine={id} data-group={group}>
    <div className="ct-bar"><a href={contestPath+"#nhom-"+group}>← Đấu trường</a>
      <ClassTools band="thpt" id={id} title={title} link={url} paused={solved||demo} attempt={url+epoch}/></div>
    <header className="ct-stage">
      <div className="ct-heading"><MachineMark id={id}/><div><small>{subject} · {name}</small><h1>{title}</h1></div></div>
      <nav aria-label="Chọn màn">{levels.map((level,i)=>{
        const score=best(profile,id,i);
        return <a href={contestUrl(id,i)} key={i} title={level.title} aria-label={"Màn "+(i+1)+", "+level.title+", "+score+" sao"} aria-current={index===i?"page":undefined}>{i+1}{score>0&&<sup aria-hidden="true">★</sup>}</a>;
      })}</nav>
    </header>
    <div className="ct-desk" ref={desk}>
      <div className="ct-bench" role="group" aria-label="Bàn chơi" aria-describedby="ct-task" onClickCapture={keepBoardFocus}>
        <p className="ct-task" id="ct-task" tabIndex={-1}>{prompt}</p>
        {!demo&&!solved&&<button type="button" className="ct-skip" onClick={()=>focusAfter(".ct-actions .ct-go")}>Đến nút kiểm tra</button>}
        {demo&&<strong className="ct-demo" tabIndex={-1}>Lời giải mẫu</strong>}
        <MoveTray id={id} locked={demo||solved||saving} key={epoch} turn={turn}>
        <Board key={epoch+"-"+demo} moves={demo?solution:moves} locked={demo||solved||saving} edit={edit}/>
        </MoveTray>
        <div className="ct-verdict" tabIndex={-1} aria-live="polite" aria-atomic="true" data-right={solved}>
          {!demo&&feedback&&<><BipFace mood={solved?"idle":"try"}/><div>
            {solved&&<strong>Đã vượt màn · {"★".repeat(stars)}</strong>}
            <p>{feedback.message}</p>
            {saveError&&<p>Chưa lưu được số sao trên thiết bị.</p>}
          </div></>}
          {(demo||solved)&&<p>{explain}</p>}
        </div>
        <div className="ct-actions">
          {demo?<button className="ct-go" onClick={e=>{setDemo(false);if(!e.detail)focusAfter(".ct-task")}}>Tiếp tục chơi</button>:<>
            {!solved&&<button disabled={history.length<2} onClick={e=>{if(!e.detail&&history.length===2)focusAfter(".ct-task");setFeedback(undefined);setTurn(n=>n-1);setHistory(old=>old.slice(0,-1));setEpoch(e=>e+1)}}>↶ Hoàn tác</button>}
            <button disabled={saving} onClick={e=>{reset();if(!e.detail)focusAfter(".ct-task")}}>Làm lại</button>
            {solved?<a className="ct-go" href={following<0?contestPath:contestUrl(id,following)}>{following<0?"Về đấu trường":"Màn tiếp"} →</a>:
            <button className="ct-go" disabled={saving} onClick={e=>submit(e.detail===0)}>{saving?"Đang lưu…":"Kiểm tra ✓"}</button>}
          </>}
        </div>
        <button type="button" className="ct-skip" onClick={()=>focusAfter(".ct-task")}>Quay lại đề bài</button>
      </div>
      <aside className="ct-side">
        <div className="ct-coach">
          <h2><BipFace/> Bíp <span className="ct-best" role="img" aria-label={"Kỷ lục "+best(profile,id,index)+" trên 3 sao"}>
            {[1,2,3].map(n=><span key={n} aria-hidden="true" data-earned={best(profile,id,index)>=n}>★</span>)}
          </span></h2>
          <details className="ct-score-guide"><summary>Cách tính sao</summary>
            <p>3 ★ đúng ngay · 2 ★ sau gợi ý hoặc thử sai · 1 ★ sau khi xem mẫu.</p>
          </details>
          {!solved&&!demo&&<button disabled={hinted} onClick={e=>{setHinted(true);if(!e.detail)focusAfter(".ct-hint")}}>✦ Gợi ý</button>}
          {hinted&&<p className="ct-hint" role="status" tabIndex={-1}>{hint}</p>}
          {!demo&&<button disabled={saving} onClick={e=>{if(!solved)setRevealed(true);setDemo(true);if(!e.detail)focusAfter(".ct-demo")}}>Xem mẫu</button>}
        </div>
        <nav className="ct-study" aria-label="Học liệu liên quan">
          <a target="_blank" rel="noopener" href={"/bai-hoc/"+lesson+"/"}>Bài học ↗</a>
          {sheet&&<a target="_blank" rel="noopener" href={"/cheatsheet/"+sheet+"/"}>Tra nhanh ↗</a>}
          {simulation&&<a target="_blank" rel="noopener" href={"/mo-phong/"+simulation+"/"}>Mô phỏng ↗</a>}
        </nav>
      </aside>
    </div>
  </div>;
}
