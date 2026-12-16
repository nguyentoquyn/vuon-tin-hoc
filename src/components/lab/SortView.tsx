import type {Frame} from "../../lib/experiment";
import "./sort-view.css";

export default function SortView({frame}:{frame:Frame}){
  const {values,active,done}=frame;
  const max=Math.max(1,...values);
  const seen=new Map<number,number>();
  const describe=(indices:number[])=>indices.map(i=>i+1).join(", ");
  return <div className="vt-sort-view">
    <div className="vt-bars" role="img"
      aria-label={"Dãy số "+values.join(", ")+(active.length?". Đang xét ô "+describe(active):"")+(done.length?". Đã chốt ô "+describe(done):"")}>
      {values.map((value,index)=>{
        const count=seen.get(value)??0;
        seen.set(value,count+1);
        const state=active.includes(index)?"active":done.includes(index)?"done":"idle";
        return <div key={value+"."+count} className="vt-column" data-state={state} aria-hidden="true"
          style={{width:100/values.length+"%",transform:"translateX("+100*index+"%)",fontSize:"clamp(10px,"+42/values.length+"cqi,16px)"}}>
          <div className="vt-stalk" style={{height:13+87*value/max+"%"}}>
            <b>{value}</b>
            <svg viewBox="0 0 32 20" width="32" height="20" focusable="false">
              <path d="M15 20v-6Q1 14 1 3q13 0 15 9Q17 1 31 1q0 13-13 13v6z" fill="currentColor"/>
            </svg>
          </div>
        </div>;
      })}
    </div>
    <div className="vt-sort-key" aria-hidden="true">
      <span>Đang xét</span><span>Đã chốt</span>
    </div>
  </div>;
}
