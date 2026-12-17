import test from "node:test";
import assert from "node:assert/strict";
import {assignmentId,classifySubmissions,readSubmissionFile} from "../src/lib/classResults.ts";
import {encodePlan} from "../src/lib/classPlan.ts";

const plan=encodePlan({title:"11B",steps:[{id:"lab-logic-studio",minutes:15}],quiz:["sc1"]});
const entry={alias:"HS01",answers:[1],assignment:assignmentId(plan),done:[true]};
const file=(data:unknown)=>({label:"test.json",raw:JSON.stringify(data)});
test("Tách bài hợp lệ, trùng trong cùng lượt, trùng bài cũ, sai đợt và lỗi tệp",()=>{
  const saved={...entry,alias:"HS02"};
  const report=classifySubmissions(plan,[saved],[
    file({...entry,score:99}),file({...entry,alias:"hs01",answers:[2]}),file(saved),
    file({...entry,assignment:"other"}),file({...entry,answers:[7]}),
    {label:"oops",raw:"",error:"Lỗi đọc tệp"}
  ]);
  assert.deepEqual(report.added,[entry]);
  assert.equal(report.issues.length,5);
  assert.deepEqual(report.issues[0].replacement?.answers,[2]);
  assert.deepEqual(report.issues[1].replacement,saved);
  assert.equal(report.issues[4].reason,"Lỗi đọc tệp");
  assert.equal(report.summary,"Đã nhận 1 · Trùng mã 2 · Khác đợt 1 · Không hợp lệ 2");
});
test("Đọc tệp offline theo tên, giới hạn trước khi đọc và chấp nhận UTF-8 BOM",async()=>{
  const good=await readSubmissionFile(new File(["\ufeff"+JSON.stringify(entry)],"one.json"));
  const big=await readSubmissionFile(new File(["a".repeat(4097)],"big.json"));
  assert.equal(big.raw,"");
  const report=classifySubmissions(plan,[],[big,good]);
  assert.deepEqual(report.added,[entry]);
  assert.equal(report.issues[0].source.label,"big.json");
});
