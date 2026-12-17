import Bip from "./Bip";
import {useLayoutEffect,useRef,useState} from "react";
import type {Mission} from "../lib/pythonMissions";
import {pythonCard} from "../lib/pythonRecall";
import {recordCard} from "../lib/recallDeck";

export interface JudgeProps {
  mission: Mission;
  source: string;
  tracing: boolean;
  onBusy: (busy:boolean)=>void;
  onPass?: ()=>void;
  onReplay: (input:string)=>void;
}

type Reply =
  | {type:"ready"; total:number}
  | {type:"progress"; index:number}
  | {type:"done"; passed:number; elapsedMs:number; problem?:string; actual?:string}
  | {type:"error"};

export function PythonJudge({mission,source,tracing,onBusy,onPass,onReplay}:JudgeProps) {
  const [message,report] = useState("");
  const [replay,setReplay] = useState<string>();
  const [progress,track] = useState<number>();
  const [total,setTotal] = useState(0);
  const active = useRef<Worker|null>(null);
  const timer = useRef<number|undefined>(undefined);
  const extended = mission.level==="HSG" || mission.level==="ICPC";
  const small = mission.tests.length;

  function dispose() {
    window.clearTimeout(timer.current);
    active.current?.terminate();
    active.current=null;
  }
  useLayoutEffect(()=>{
    report(""); setReplay(undefined); track(undefined);
    return () => {
      if (active.current) onBusy(false);
      dispose();
    };
  },[source,mission]);
  function finish(text:string) {
    dispose(); track(undefined); onBusy(false); report(text);
  }
  function missed(problem:string, text:string) {
    const saved = recordCard(pythonCard(mission,problem,"python"),"miss");
    finish(text+"\n"+(saved?"Bíp đã lưu thẻ ôn vào Sổ câu hay quên.":"Chưa lưu được thẻ ôn trên máy này."));
  }
  function submit() {
    if(active.current || tracing || !source.trim()) return;
    onBusy(true); track(0); setTotal(0); setReplay(undefined);
    report("Đang mở bộ chấm trên máy…");
    const unavailable = ()=>finish("Không mở được bộ chấm. Hãy cập nhật gói Python trong Kho ngoại tuyến rồi thử lại.");
    try {
      const worker = new Worker(new URL("../workers/pythonJudge.worker.ts",import.meta.url),{type:"module"});
      active.current=worker;
      let count=0;
      function deadline(ms:number,expired:()=>void) {
        window.clearTimeout(timer.current);
        timer.current=window.setTimeout(()=>{if(active.current===worker) expired()},ms);
      }
      deadline(60000,unavailable);
      worker.onmessageerror=worker.onerror=()=>{
        if(active.current!==worker) return;
        if(count) finish("Bộ chấm bị gián đoạn. Hãy kiểm tra bộ nhớ và thử lại.");
        else unavailable();
      };
      worker.onmessage=({data}:MessageEvent<Reply>)=>{
        if(active.current!==worker) return;
        if(data.type==="ready") {
          count=data.total;
          if(count<small || (extended && count===small)) return unavailable();
          setTotal(count);
          deadline(8000,unavailable);
        } else if(data.type==="progress") {
          const index=data.index;
          track(index);
          report((index<small?"Đang chấm mẫu và ca cơ sở":"Đang chấm dữ liệu lớn hoặc biên")+" · "+(index+1)+"/"+count);
          deadline(8000,()=>missed("Quá 8 giây","Quá 8 giây ở ca "+(index+1)+"/"+count+". Kiểm tra vòng lặp và độ phức tạp."));
        } else if(data.type==="done" && count) {
          const {passed,problem,actual}=data;
          const summary="Đã qua "+passed+"/"+count+" · "+Math.round(data.elapsedMs)+" ms";
          if(!problem && passed===count) {
            recordCard(pythonCard(mission,"","python"),"solved");
            finish("Chính xác! "+summary);
            onPass?.();
          } else if(problem && passed<count) {
            const example=mission.tests[passed];
            if(example) setReplay(example[0]);
            const detail = example
              ? "\nĐầu vào: "+(example[0] || "(trống)")+"\nCần in: "+(example[1] || "(trống)")+
                "\nNhận được: "+(actual || "(trống)")
              : "\nThử lại với dãy ngắn, giá trị ở biên hoặc dữ liệu lặp.";
            missed(problem,summary+"\nCa "+(passed+1)+(example?"":" · Lớn / biên")+" · "+problem+detail);
          } else unavailable();
        } else unavailable();
      };
      worker.postMessage({source,tests:mission.tests,id:mission.id});
    } catch { unavailable(); }
  }
  return <div className="judge">
    <div className="judge-title">
      <Bip size={48} pose={progress!==undefined?"curious":message.startsWith("Chính xác!")?"correct":"point"}/>
      <strong>Chấm bài trên máy</strong>
    </div>
    <p>Dùng bộ dữ liệu riêng, bỏ qua ô nhập thử.<br/>{small} ca cơ sở{extended && " + dữ liệu lớn hoặc biên"} · 8 giây/ca · Tối đa 1 MiB đầu ra</p>
    {progress===undefined
      ? <button disabled={tracing || !source.trim()} onClick={submit}>Chấm bài</button>
      : <button onClick={()=>finish("Đã dừng chấm. Mã của bạn vẫn ở đây.")}>Dừng chấm</button>}
    {progress!==undefined && total>0 && <progress aria-label="Tiến độ chấm" max={total} value={progress}/>}
    <p role="status">{message}</p>
    {replay!==undefined && <button disabled={tracing} onClick={()=>onReplay(replay)}>Mô phỏng ca sai</button>}
  </div>;
}
