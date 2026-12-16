import type {Frame,Graph} from "../../lib/experiment";
import {vertex} from "../../lib/graphExperiment";
import "./graph-view.css";

export default function GraphView({graph,frame,id}:{graph:Graph;frame:Frame;id:string}){
  const {nodes,edges}=graph;
  const {done,active,edges:tree=[],frontier=[],values}=frame;
  const extra=!["dfs","bfs","dijkstra"].includes(id),weighted=id==="dijkstra"||extra,deep=id==="dfs";
  const current=active[active.length-1];
  const examining=edges.findIndex(e=>active.length===2 && active.includes(e.a) && active.includes(e.b));
  const val=(i:number)=>Number.isFinite(values[i])?values[i]:"∞";
  const line=(i:number)=>{
    const e=edges[i],a=nodes[e.a],b=nodes[e.b];
    return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}/>;
  };
  return <div className="vt-graph-view">
    <svg role="img" aria-label={"Đỉnh đang xét "+(active.map(vertex).join(" tới ")||"–")+". Cạnh nổi bật "+tree.map(i=>vertex(edges[i].a)+vertex(edges[i].b)).join(", ")} viewBox="-6 -6 372 232">
      <g stroke="var(--outline)" strokeWidth="1.8">{edges.map((_,i)=>line(i))}</g>
      <g stroke="var(--accent)" strokeWidth="3">{tree.map(line)}</g>
      {examining>=0 && <g stroke="var(--focus)" strokeWidth="4" strokeDasharray="7 4">{line(examining)}</g>}
      {weighted && edges.map(({a,b,w},i)=><text key={i} className="gv-weight" x={(nodes[a].x+nodes[b].x)/2} y={(nodes[a].y+nodes[b].y)/2} dy=".34em">{w}</text>)}
      {nodes.map(({x,y},i)=><g key={i} transform={"translate("+x+" "+y+")"}>
        {current===i && <circle className="gv-ring" r="20" fill="none" stroke="var(--focus)" strokeWidth="2"/>}
        <circle r="15" fill={done.includes(i)?"var(--action)":frontier.includes(i)?"var(--accent-soft)":"var(--panel)"}
          stroke={active.includes(i)?"var(--focus)":frontier.includes(i)?"var(--accent)":"var(--outline)"}
          strokeWidth="2" strokeDasharray={frontier.includes(i)?"5 2":undefined}/>
        <text dy=".34em" fill={done.includes(i)?"var(--on-action)":"var(--ink)"}>{vertex(i)}</text>
      </g>)}
    </svg>
    <div className="gv-row"><strong>{extra?"Giá trị từng đỉnh":weighted?"Chi phí từ A":deep?"Độ sâu":"Số cạnh từ A"}</strong>
      {nodes.map((_,i)=><span key={i} data-current={i===current}>{vertex(i)} {val(i)}</span>)}
    </div>
    <div className="gv-row"><strong>{extra?id.startsWith("tree")?"Nhánh đang xét":"Đang chờ":weighted?"Ưu tiên nhỏ nhất":deep?"Ngăn xếp ↑":"Hàng đợi →"}</strong>
      {frontier.length?frontier.map((v,i)=><span key={i} data-next={deep?i===frontier.length-1:i===0}>{vertex(v)}{weighted?" · "+val(v):""}</span>):"Trống"}
    </div>
  </div>;
}
