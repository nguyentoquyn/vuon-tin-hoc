import {useLayoutEffect, useRef, useState} from "react";

type Props = {code:string; tests:[string,string][]; onPass:()=>void};
type Reply =
  | {type:"ready"; total:number}
  | {type:"progress"; index:number}
  | {type:"done"; passed:number; problem?:string}
  | {type:"error"};

export default function WorkshopCheck({code,tests,onPass}:Props) {
  const active=useRef<Worker|null>(null);
  const timer=useRef<number|undefined>(undefined);
  const [busy,setBusy]=useState(false);
  const [message,report]=useState("");
  const [failed,setFailed]=useState(false);
  const pass=useRef(onPass);
  useLayoutEffect(()=>{pass.current=onPass},[onPass]);
  function dispose(){
    window.clearTimeout(timer.current);
    active.current?.terminate();
    active.current=null;
  }
  useLayoutEffect(()=>{
    setBusy(false);report("");setFailed(false);
    return dispose;
  },[code,tests]);
  function finish(text:string){
    dispose();setBusy(false);report(text);
  }
  function check(){
    if(active.current||!code.trim()||!tests.length)return;
    setBusy(true);setFailed(false);report("Bíp đang mở bộ chấm…");
    const unavailable=()=>finish("Không mở được bộ chấm. Hãy cập nhật gói Python rồi thử lại.");
    try{
      const worker=new Worker(new URL("../workers/pythonJudge.worker.ts",import.meta.url),{type:"module"});
      active.current=worker;
      const total=tests.length;
      let next=0,ready=false;
      function deadline(ms:number,expire:()=>void){
        window.clearTimeout(timer.current);
        timer.current=window.setTimeout(()=>{if(active.current===worker)expire()},ms);
      }
      deadline(60000,unavailable);
      worker.onerror=worker.onmessageerror=()=>{
        if(active.current===worker)unavailable();
      };
      worker.onmessage=({data}:MessageEvent<Reply>)=>{
        if(active.current!==worker)return;
        if(data.type==="ready"&&data.total===total){
          ready=true;deadline(8000,unavailable);
        }else if(ready&&data.type==="progress"&&data.index===next&&next<total){
          const index=++next;
          report("Đang thử ca "+index+"/"+total);
          deadline(8000,()=>finish("Ca "+index+" quá 8 giây. Kiểm tra điều kiện dừng của vòng lặp."));
        }else if(ready&&data.type==="done"&&next===total){
          if(data.passed===total&&!data.problem){
            finish("✓ Đạt "+total+"/"+total+" ca thử");
            pass.current();
          }else{
            setFailed(true);
            finish("Đạt "+data.passed+"/"+total+" · "+(data.problem||"Kiểm tra lại kết quả in."));
          }
        }else unavailable();
      };
      worker.postMessage({source:code,tests,id:"workshop",all:true});
    }catch{unavailable()}
  }
  return <>
    <div className="studio-row">
      {busy?<button type="button" onClick={()=>finish("Đã dừng kiểm tra.")}>Dừng kiểm tra</button>:
        <button className="studio-save" type="button" onClick={check} disabled={!code.trim()||!tests.length}>Kiểm tra chặng</button>}
      <span role="status">{message}</span>
    </div>
    {failed&&<details>
      <summary>Đối chiếu dữ liệu và kết quả cần in</summary>
      {tests.map(([input,output],i)=><div key={i}>
        <strong>Ca {i+1}</strong>
        <pre style={{whiteSpace:"pre-wrap"}}>{input||"(Không nhập)"}{"\n→ "}{output}</pre>
      </div>)}
    </details>}
  </>;
}
