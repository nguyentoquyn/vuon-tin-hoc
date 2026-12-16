import type { TraceFrame } from "../lib/pythonTraceTypes";
import "./play-variables.css";

// Keep truncated, nested and string previews verbatim. Splitting those on commas
// could give an element a misleading index.
function cells(preview?:string) {
  if (!preview?.startsWith("[") || !preview.endsWith("]")) return;
  const items = preview.slice(1,-1).split(", ");
  if (items.every(v=>/^(?:True|False|None|-?\d+(?:\.\d+)?(?:e[+-]?\d+)?)$/.test(v))) return items;
}

export function PlayVariables({frame,previous}:{frame:TraceFrame,previous?:TraceFrame}) {
  const before = new Map(previous?.values.map(v=>[v.scope+":"+v.name,v.value]));
  return <dl className="play-vars">
    {frame.values.map(({scope,name,value},i)=>{
      const key = scope+":"+name;
      const old = scope==="local" && frame.scope!==previous?.scope ? undefined : before.get(key);
      const changed = value!==old;
      const items = cells(value);
      const prior = cells(old);
      return <div key={key+i} data-change={changed||undefined} data-list={!!items||undefined}>
        <dt><code>{name}</code>{scope==="local" && " · tạm"}
          {changed && <small>{old===undefined?"Mới":"Đổi"}</small>}
        </dt>
        <dd key={value}>
          {changed && old!==undefined && <span className="play-before">Trước <code>{old}</code></span>}
          {items ? <div className="play-cells">{items.map((item,index)=>
            <span key={index} data-change={prior?.[index]!==item || undefined}>
              <small>[{index}]</small><code>{item}</code>
            </span>)}</div> : <code>{value}</code>}
        </dd>
      </div>;
    })}
  </dl>;
}
