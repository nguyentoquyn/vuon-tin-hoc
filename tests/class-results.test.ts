import test from "node:test";
import assert from "node:assert/strict";
import {assignmentId,parseBatches,submission,batchKey} from "../src/lib/classResults.ts";
import {quizBank} from "../src/lib/classQuiz.ts";
import {encodePlan,decodePlan} from "../src/lib/classPlan.ts";
import {exportBackup,restoreBackup} from "../src/lib/studyBackup.ts";
import {clearLearningData} from "../src/lib/clearLearningData.ts";

const item={id:"lab-logic-studio",title:"Logic",grades:[10],kind:"Thực hành",url:"/logic-studio/"};
const items=new Map([[item.id,item]]);
const draft={title:"10A + B",steps:[{id:item.id,minutes:15}],quiz:["sc1","sc2"]};
const plan=encodePlan(draft);
const entry={alias:"HS01",answers:[1,3],assignment:assignmentId(plan),done:[true]};
test("QR round-trip and question integrity",()=>{
  assert.deepEqual(decodePlan(plan,items),draft);
  assert.equal(decodePlan(plan+"&cau=sc2",items),null);
  assert.equal(decodePlan(plan+"&cau=undefined",items),null);
  assert.equal(new Set(quizBank.map(q=>q.id)).size,quizBank.length);
  for(const q of quizBank){
    assert.equal(new Set(q.options).size,4);
    assert(q.options[q.answer]&&q.why);
  }
});
test("Reject invalid answers, aliases, changed plans, duplicate submissions and discard client scores",()=>{
  assert.deepEqual(submission({...entry,score:999},plan),entry);
  for(const patch of [{answers:[7,1]},{answers:[1]},{alias:"=SUM(A1)"},{done:[1]},{done:[]}]){
    assert.throws(()=>submission({...entry,...patch},plan));
  }
  assert.throws(()=>submission(entry,encodePlan({...draft,title:"10C"})));
  assert.throws(()=>parseBatches(JSON.stringify([{plan,entries:[entry,{...entry,alias:"hs01"}]}])));
});
test("Class results are backed up and cleared with teacher data",()=>{
  class Store{
    [key:string]:unknown;
    getItem(k:string){return this[k]??null}
    setItem(k:string,v:string){this[k]=v}
    removeItem(k:string){delete this[k]}
  }
  for(const key of ["localStorage","sessionStorage"])Object.defineProperty(globalThis,key,{value:new Store(),configurable:true});
  const batch=[{plan,entries:[entry]}];
  localStorage.setItem(batchKey,JSON.stringify(batch));
  const backup=exportBackup();
  clearLearningData(globalThis,new Set(["plan"]));
  assert.equal(localStorage.getItem(batchKey),null);
  restoreBackup(backup);
  assert.deepEqual(parseBatches(localStorage.getItem(batchKey)!),batch);
});
