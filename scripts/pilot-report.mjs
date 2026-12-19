// Read a directory of voluntarily handed over teacher feedback. Never print file names.
import {open,readdir} from "node:fs/promises";
import {join} from "node:path";
import {trialLessons,pilotFields,pilotChoices,validPilotFeedback} from "../src/lib/pilotFeedback.ts";

async function main(){
  if(process.argv.length!==3)throw Error("usage");
  const dir=process.argv[2];
  const rows=[];
  let rejected=0;
  for(const entry of await readdir(dir,{withFileTypes:true})){
    if(!entry.isFile()||!entry.name.toLowerCase().endsWith(".json"))continue;
    try{
      const file=await open(join(dir,entry.name),"r");
      try{
        if((await file.stat()).size>4096)throw Error("length");
        const row=JSON.parse(await file.readFile("utf8"));
        if(!validPilotFeedback(row))throw Error("schema");
        rows.push(row);
      }finally{await file.close()}
    }catch{rejected++}
  }
  console.log(`Phiếu hợp lệ ${rows.length} · Bỏ qua ${rejected} tệp JSON không hợp lệ`);
  if(!rows.length){process.exitCode=1;return}
  console.log("Mỗi tệp tính một lượt phản hồi. Không thể xác định số giáo viên riêng biệt.");
  for(const {id,title} of trialLessons){
    const group=rows.filter(r=>r.lesson===id);
    const count=(key,value)=>group.filter(r=>r[key]===value).length;
    console.log(`\n${title} · ${group.length} phiếu`);
    if(!group.length)continue;
    for(const key of pilotFields){
      const {label,options}=pilotChoices[key];
      console.log(label);
      console.log(Object.entries(options).map(([v,name])=>name+" "+count(key,v)).join(" · "));
    }
  }
  const answered=rows.filter(r=>r.interest!=="skip");
  console.log("\nMuốn dùng lại",rows.filter(r=>r.reuse==="yes").length,"/",rows.length);
  console.log("Sẵn lòng mua (khảo sát, chưa có giao dịch)",answered.length?
    answered.filter(r=>r.interest==="yes").length+" / "+answered.length:"Chưa có câu trả lời");
  if(rejected)process.exitCode=2;
}
main().catch(()=>{console.error("Cần thư mục đọc được. Dùng node scripts/pilot-report.mjs <thư-mục-phiếu>");process.exitCode=1});
