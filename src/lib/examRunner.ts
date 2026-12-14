import type { Mission } from "./pythonMissions";
import type { Attempt } from "./examScore";

export function runExam(mission: Mission, source: string, seconds: number, all: boolean,
  sample: boolean, progress: (text:string)=>void, signal: AbortSignal): Promise<Attempt> {
  return new Promise((resolve,reject)=>{
    const worker = new Worker(new URL("../workers/pythonJudge.worker.ts",import.meta.url),{type:"module"});
    let total = 0;
    let timer: number;
    function stop() {
      clearTimeout(timer);
      signal.removeEventListener("abort",fail);
      worker.terminate();
    }
    function fail() { stop(); reject(new Error("Không chạy được Python")); }
    function done(passed:number,problem?:string) {
      stop();
      resolve({id:mission.id,seconds,passed,total,problem});
    }
    signal.addEventListener("abort",fail);
    timer=window.setTimeout(fail,60000);
    worker.onerror=worker.onmessageerror=fail;
    worker.onmessage=({data})=>{
      if(data.type==="ready") {
        total=data.total;
        if(!Number.isInteger(total) || total<(sample?1:mission.tests.length+1)) return fail();
      } else if(data.type==="progress" && total) {
        progress("Đang chấm "+mission.name+" · "+(data.index+1)+"/"+total);
        clearTimeout(timer);
        timer=window.setTimeout(()=>done(0,"Quá 8 giây ở ca "+(data.index+1)),8000);
      } else if(data.type==="done" && total && Number.isInteger(data.passed) && data.passed>=0 && data.passed<=total) {
        done(data.passed,sample && data.problem ? data.problem+" · Nhận được "+(data.actual||"(trống)") : data.problem);
      } else fail();
    };
    worker.postMessage({id:sample?"":mission.id,source,all,tests:sample?mission.tests.slice(0,1):mission.tests});
  });
}
