import type {AdvancedFrame} from "./advanced-types.ts";

type Change={label:string;before:string;after:string};
const printable=(v:string|number|null|undefined)=>v===undefined?"—":v===null?"∅":String(v);

// Compare adjacent snapshots, never the last rendered screen (scrubbing may skip frames).
export function frameChanges(prev:AdvancedFrame,now:AdvancedFrame){
  const rows:Change[]=[];
  function add(label:string,before:string,after:string){
    if(before!==after)rows.push({label,before,after});
  }
  for(const [name,value] of Object.entries(now.vars??{})){
    add(name,printable(prev.vars?.[name]),printable(value));
  }
  const a=prev.values??[], b=now.values??[];
  for(let i=0;i<Math.max(a.length,b.length);i++){
    const label=(f:AdvancedFrame)=>f.labels?.[i]??String(i);
    const value=(f:AdvancedFrame)=>printable(f.values?.[i]);
    if(label(prev)!==label(now)&&i<a.length&&i<b.length)
      add("Ô "+i,label(prev)+" · "+value(prev),label(now)+" · "+value(now));
    else add("Ô "+(i<b.length?label(now):label(prev)),value(prev),value(now));
  }
  if(!rows.length){
    const focus=(f:AdvancedFrame)=>f.graph?.activeNodes?.map(i=>f.graph!.nodes[i]?.label).join(", ")
      ||f.active?.map(i=>f.labels?.[i]??i).join(", ")||"—";
    add(now.graph?"Đỉnh đang xét":"Ô đang xét",focus(prev),focus(now));
  }
  if(!rows.length)add("Dòng mã giả",String(prev.line+1),String(now.line+1));
  return rows;
}
