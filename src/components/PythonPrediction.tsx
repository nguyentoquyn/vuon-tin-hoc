import type {TraceResult} from "../lib/pythonTraceTypes";
import type {Reading} from "../lib/readCode";
import "./prediction.css";

export function assess(result:TraceResult,guess:string){
  if(result.error||result.truncated||result.outputClipped)return null;
  const clean=(s:string)=>s.replace(/\r\n?/g,"\n").replace(/\n$/,"");
  const expected=clean(guess), actual=clean(result.frames.at(-1)?.output??"");
  let offset=0;
  while(offset<expected.length&&expected[offset]===actual[offset])offset++;
  const at=result.frames.findIndex(f=>f.output.replace(/\r\n?/g,"\n").length>offset);
  const step=at<0?result.frames.length-1:Math.max(0,at-1);
  return {expected,actual,step,match:expected===actual,line:actual.slice(0,offset).split("\n").length};
}

export function Prediction({answer,reading,jump,retry,modify}:{
  answer:ReturnType<typeof assess>;reading?:Reading;jump:(step:number)=>void;retry:()=>void;modify:()=>void
}){
  if(!answer)return <div className="py-outcome" role="status">Chưa thể đối chiếu. Hãy kiểm tra lỗi hoặc rút ngắn lần chạy.</div>;
  const {expected,actual,step,match,line}=answer;
  return <div className="py-outcome" data-match={match}>
    <strong role="status">{match?"✓ Dự đoán khớp":'Khác từ dòng in '+line}</strong>
    {!match&&<div className="py-diff">{[expected,actual].map((s,i)=><div key={i}>
      {i?"Thực tế":"Bạn đoán"}<pre>{s===""?"∅":s.split("\n").map((row,j)=><span key={j} data-diff={j+1===line}>{row.replaceAll(" ","·")||"↵"}</span>)}</pre>
    </div>)}</div>}
    {reading&&<p>{reading.why}</p>}
    <div className="py-options">
      {!match&&<button type="button" onClick={()=>jump(step)}>Xem bước {step}</button>}
      <button type="button" onClick={retry}>Đoán lại</button>
    </div>
    {reading&&<div className="py-change"><b>Thử đổi mã</b><p>{reading.modify}</p>
      <button type="button" onClick={modify}>Sửa mã</button></div>}
  </div>;
}
