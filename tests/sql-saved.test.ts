import test from "node:test";
import assert from "node:assert/strict";
import {saveQuery,removeQuery,listQueries,queryKey,parseQueries} from "../src/lib/sqlSaved.ts";
import {exportBackup,restoreBackup} from "../src/lib/studyBackup.ts";
import {clearLearningData} from "../src/lib/clearLearningData.ts";

class Store {
  [key:string]:unknown;
  getItem(key:string){return this[key]??null}
  setItem(key:string,value:string){this[key]=value}
  removeItem(key:string){delete this[key]}
}
const item={id:crypto.randomUUID(),name:"Sĩ số",db:1,sql:"SELECT COUNT(*) FROM lop;"};
test("SQL Studio validates metadata and rejects duplicate ids",()=>{
  for(const patch of [{db:3},{db:-1},{db:0.2},{name:" "},{name:"x".repeat(61)},{id:"x"},{sql:""},{sql:"x".repeat(12001)}]){
    assert.throws(()=>saveQuery({...item,...patch}));
  }
  assert.throws(()=>parseQueries(JSON.stringify([item,item])));
});
test("SQL Studio preserves queries through backup, privacy cleanup and restore",()=>{
  for(const key of ["localStorage","sessionStorage"]){
    Object.defineProperty(globalThis,key,{value:new Store(),configurable:true});
  }
  localStorage.setItem("other","untouched");
  const next={...item,id:crypto.randomUUID(),db:0};
  saveQuery(item);
  saveQuery(next);
  const edit={...item,db:2,sql:"SELECT 42;"};
  saveQuery(edit);
  assert.deepEqual(listQueries(),[edit,next]);
  const backup=exportBackup();
  removeQuery(next.id);
  clearLearningData(globalThis,new Set(["history"]));
  assert.deepEqual(listQueries(),[edit]);
  clearLearningData(globalThis,new Set(["progress"]));
  assert.equal(localStorage.getItem(queryKey),null);
  restoreBackup(backup);
  assert.deepEqual(listQueries(),[edit,next]);
  assert.equal(localStorage.getItem("other"),"untouched");
  localStorage.setItem(queryKey,"{");
  assert.throws(()=>saveQuery(item),/Không đọc/);
  assert.throws(()=>exportBackup());
  restoreBackup(backup);
  localStorage.setItem=()=>{throw Error("quota")};
  assert.throws(()=>saveQuery(item),/Không lưu/);
});
