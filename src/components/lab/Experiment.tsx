import { Timeline } from "./Timeline";
import {networkTrace} from "../../lib/networkLab";
import {treeTrace} from "../../lib/treeLab";
import {dpTrace} from "../../lib/dpLab";
import {structureTrace} from "../../lib/structureLab";
import {useRef,useState,useEffect,useMemo} from "react";
import {names,example,decodeSetup,graphs,groups,type Algorithm,type Setup} from "../../lib/experiment";
import {graphTrace} from "../../lib/graphExperiment";
import {sortTrace} from "../../lib/sortExperiment";
import GraphEditor from "./GraphEditor";
import GraphView from "./GraphView";
import SortView from "./SortView";
import "./experiment.css";

function ValueBars({values,commit,pause}:{values:number[];commit:(a:number[])=>void;pause:()=>void}){
  const [preview,setPreview]=useState<number[]>();
  const drag=useRef<{id:number;next?:number[]} | null>(null);
  function finish(id:number,cancel=false){
    if(drag.current?.id!==id)return;
    const next=drag.current.next;
    drag.current=null;
    setPreview(undefined);
    if(!cancel&&next)commit(next);
  }
  return <div className="xp-bars">{(preview??values).map((v,i)=><label key={i}>{v}
    <span className="xp-stem"><i style={{height:v+"%"}}/>
      <input aria-label={"Giá trị thứ "+(i+1)} type="range" min="1" max="99" value={v}
        onPointerDown={e=>{
          if(!e.isPrimary||e.button!==0)return;
          pause();
          drag.current={id:e.pointerId};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerCancel={e=>finish(e.pointerId,true)}
        onLostPointerCapture={e=>finish(e.pointerId)}
        onPointerUp={e=>finish(e.pointerId)}
        onChange={e=>{
          const next=values.map((x,j)=>i===j?+e.target.value:x);
          if(!drag.current)return commit(next);
          drag.current.next=next;
          setPreview(next);
        }}/>
    </span>
  </label>)}</div>;
}

export default function Experiment(){
  const [setup,setSetup]=useState(example);
  const {ids,graph,values}=setup;
  const mode=groups.findIndex(g=>g.options.includes(ids[0]));
  const drawing=mode===1||mode===2;
  const group=groups[mode];
  const {options,trace,sample,hint}=group;
  const [input,type]=useState(values.join(", "));
  const [position,seek]=useState(0);
  const [playing,play]=useState(false);
  const [speed,pace]=useState(1);
  const [notice,tell]=useState("");
  const [link,share]=useState("");
  const [revision,revise]=useState(0);
  const traces=useMemo(()=>ids.map(id=>trace?trace(id,values):mode===2?treeTrace(id,graph):mode===3?dpTrace(id,values):mode===4?structureTrace(id,values):drawing?(graphs.includes(id)?graphTrace:networkTrace)(id,graph):sortTrace(id,values)),[setup]);
  const end=Math.max(...traces.map(t=>t.length))-1;
  const metrics=trace?["Lượt xét","Ghi ô",ids[0].startsWith("bag")?"Ô hiển thị":"Ô bộ nhớ"]:mode===2?["Cạnh đi xuống","Ô đã ghi","Đỉnh trên nhánh dài nhất"]:mode===3?["Lượt xét","Ghi ô","Ô bộ nhớ"]:mode===4?["Lượt xét","Thay đổi","Ô hiển thị tối đa"]:drawing?["Lượt xét cạnh","Cập nhật","Chờ tối đa"]:["So sánh","Ghi vào dãy","Ô tạm tối đa"];
  function reset(next:Setup){
    play(false);seek(0);setSetup(next);type(next.values.join(", "));tell("");share("");
  }
  useEffect(()=>{
    function load(){
      if(!location.hash.startsWith("#lab1="))return;
      const next=decodeSetup(location.hash);
      if(next){reset(next);revise(v=>v+1)}
      else tell("Liên kết thí nghiệm không hợp lệ. Hãy kiểm tra lại dữ liệu.");
    }
    load();
    const pause=()=>{if(document.hidden)play(false)};
    document.addEventListener("visibilitychange",pause);
    window.addEventListener("hashchange",load);
    return ()=>{window.removeEventListener("hashchange",load);document.removeEventListener("visibilitychange",pause)};
  },[]);
  useEffect(()=>{
    if(!playing)return;
    if(position>=end){play(false);return}
    const timer=setTimeout(()=>seek(position+1),640/speed);
    return ()=>clearTimeout(timer);
  },[playing,position,end,speed]);
  const move=(i:number)=>{play(false);seek(i)};
  const numbers=(v:number[])=>reset({...setup,values:v});
  const random=(n:number)=>numbers(Array.from({length:n},()=>1+Math.floor(Math.random()*99)));
  function apply(){
    const parts=input.trim().split(/[,\s;]+/);
    if(parts.length<2||parts.length>20||!parts.every(s=>/^\d{1,2}$/.test(s)&&+s>0)){
      tell("Nhập từ 2 đến 20 số nguyên từ 1 đến 99, cách nhau bằng dấu phẩy hoặc khoảng trắng.");return;
    }
    numbers(parts.map(Number));
  }
  const dirty=!drawing&&input!==values.join(", ");
  function choose(i:number,id:Algorithm){
    const next:[Algorithm,Algorithm]=[...ids];
    if(id===next[1-i])next[1-i]=next[i];
    next[i]=id;
    reset({...setup,ids:next});
  }
  function copy(){
    const url=location.origin+location.pathname+"#lab1="+encodeURIComponent(JSON.stringify(setup));
    share(url);
    tell("Liên kết mở lại dữ liệu và cặp thuật toán từ bước đầu.");
    navigator.clipboard?.writeText(url).then(()=>tell("Đã sao chép liên kết thí nghiệm.")).catch(()=>{});
  }
  return <div className="experiment-lab">
    <div className="xp-tools xp-top">
      <select aria-label="Chuyên đề thí nghiệm" value={mode} onChange={e=>{
        reset({...setup,ids:groups[Number(e.target.value)].pair});revise(v=>v+1)
      }}>{groups.map(({label},i)=><option key={label} value={i}>{label}</option>)}</select>
      <button disabled={dirty} onClick={copy}>Chia sẻ ↗</button>
    </div>
    {link&&<input aria-label="Liên kết thí nghiệm" readOnly value={link} onFocus={e=>e.target.select()}/>}
    <p role="status">{notice}</p>
    <div className="xp-input">
      {drawing?<><GraphEditor key={revision} graph={graph} onChange={g=>reset({...setup,graph:g})}/>
        <button onClick={()=>{reset({...setup,graph:example.graph});revise(v=>v+1)}}>Dùng đồ thị mẫu</button></>:
        <>
          <form className="xp-tools" onSubmit={e=>{e.preventDefault();apply()}}>
            <label htmlFor="xp-values">Dãy đầu vào</label>
            <input id="xp-values" maxLength={100} value={input} onChange={e=>{play(false);type(e.target.value);tell("");share("")}}/>
            <button className="xp-primary">Áp dụng</button>
          </form>
          <div className="xp-tools xp-presets">
            <button onClick={()=>random(values.length)}>↻ Ngẫu nhiên</button>
            <select aria-label="Dãy mẫu" value="" onChange={e=>{
              switch(e.target.value){
                case "sample":numbers([...(sample??example.values)]);break;
                case "asc":numbers([...values].sort((a,b)=>a-b));break;
                case "desc":numbers([...values].sort((a,b)=>b-a));break;
                case "repeat":numbers([3,7,3,2,7,2,3,7]);break;
              }
            }}>
              <option value="" disabled>Dãy mẫu</option>
              <option value="sample">Ví dụ</option>
              <option value="asc">Tăng dần</option>
              <option value="desc">Giảm dần</option>
              <option value="repeat">Số trùng</option>
            </select>
          </div>
          <small>Kéo cột hoặc nhập 2–20 số từ 1 đến 99.</small>
          <ValueBars key={revision} values={values} pause={()=>play(false)} commit={numbers}/>
        </>}
    </div>
    <div className="xp-controls">
      <Timeline position={position} last={end} playing={playing} jump={move} speed={speed} setSpeed={pace} disabled={dirty} compare
        toggle={()=>{if(position===end)seek(0);play(!playing)}}/>
    </div>
    {dirty&&<p>Nhấn Áp dụng để cập nhật hai bảng.</p>}
    {mode!==0&&<p>{hint??[
      "", "Thử Prim và Kruskal để so sánh cách chọn cạnh của rừng khung nhỏ nhất.",
      "Dùng cây BFS gốc A, bỏ qua đỉnh không tới được. Cạnh sáng minh họa quá trình duyệt. Chỉ số không tính bước dựng cây.",
      "Số nhỏ là chỉ số ô từ 1. Thử hai cách tìm LIS trên dãy có số trùng và so sánh lượt xét.",
      "Stack đơn điệu và Deque lưu vị trí từ 1. Heap lưu theo tầng. Thử so sánh Stack cực đại với Max Heap."
    ][mode]}</p>}
    <div className="xp-pair">{traces.map((trace,i)=>{
      const frame=trace[Math.min(position,trace.length-1)];
      return <section key={i} className="xp-track">
        <div className="xp-tools"><select disabled={dirty} aria-label={"Thuật toán "+(i+1)} value={ids[i]} onChange={e=>choose(i,e.target.value as Algorithm)}>
          {options.map(id=><option key={id} value={id}>{names[id]}</option>)}
        </select><strong>{position>=trace.length-1&&end?"✓ Xong":"Bảng "+(i+1)}</strong></div>
        {drawing?<GraphView graph={graph} frame={frame} id={ids[i]}/>:mode===0?<SortView frame={frame}/>:<div className="xp-cells">
          {frame.values.map((v,k)=><span key={k} data-lit={frame.active.includes(k)}><small>{ids[i].startsWith("bag")?k:k+1}</small>{v}</span>)}
          {!frame.values.length&&"Chưa có phần tử"}
        </div>}
        <p>{frame.note}</p>
        <dl>{[frame.ops,frame.writes,frame.space].map((v,j)=><div key={j}><dt>{metrics[j]}</dt><dd>{v}</dd></div>)}</dl>
      </section>
    })}</div>
    <aside className="xp-input">
      <strong>Bíp gợi ý</strong>
      {mode===0&&position===end&&end>0&&<p>{metrics.map((label,j)=>{
        const [a,b]=traces.map(t=>{const f=t[t.length-1];return [f.ops,f.writes,f.space][j]});
        return label+" · "+(a===b?"bằng nhau":names[ids[a<b?0:1]]+" ít hơn "+Math.abs(a-b));
      }).join(". ")}.</p>}
      <p>{mode>1?"Đổi một giá trị hoặc cạnh. Ô nào sẽ thay đổi?":drawing?"BFS đếm số cạnh ít nhất từ A. DFS ghi độ sâu trên cây duyệt. Dijkstra tìm tổng trọng số nhỏ nhất. Thử tăng trọng số một cạnh và quan sát đường đi thay đổi.":"Thử chạy lại với cùng dãy đã sắp tăng. Thuật toán nào giảm số lần so sánh nhiều nhất?"}</p>
      <small>Số bước không đo thời gian chạy. {mode>1?"Chỉ so sánh khi cùng mục tiêu và cách đếm.":drawing?"Mỗi cạnh vô hướng có thể được xét từ hai đầu. Số cập nhật bỏ qua khởi tạo A. Chờ tối đa là số đỉnh lớn nhất trong hàng đợi hoặc ngăn xếp.":"Ô tạm chỉ đếm các giá trị lưu ngoài dãy, bỏ qua biến chỉ số và ngăn xếp lời gọi."}</small>
    </aside>
  </div>
}
