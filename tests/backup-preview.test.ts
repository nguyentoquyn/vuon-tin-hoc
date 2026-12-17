import test from "node:test";
import assert from "node:assert/strict";
import {exportBackup,previewBackup,restoreBackup} from "../src/lib/studyBackup.ts";

test("Xem trước, đổi dữ liệu giữa chừng, sai phiên bản và hết dung lượng khi phục hồi",()=>{
  let full=false;
  class Store{
    [key:string]:unknown;
    getItem(k:string){return this[k]??null}
    setItem(k:string,v:string){
      if(full&&k==="vt-python-passed")throw Error("QuotaExceededError");
      this[k]=v;
    }
    removeItem(k:string){delete this[k]}
  }
  for(const key of ["localStorage","sessionStorage"])Object.defineProperty(globalThis,key,{value:new Store(),configurable:true});
  localStorage.setItem("vt-python-passed",'["square"]');
  const backup=exportBackup();
  localStorage.removeItem("vt-python-passed");
  localStorage.setItem("vt-garden-water","123");
  const preview=previewBackup(backup);
  assert.match(preview.summary,/v1/);
  assert.match(preview.summary,/xóa 1/);
  assert.match(preview.summary,/thêm 1/);
  localStorage.setItem("vt-garden-water","123,124");
  assert.throws(()=>restoreBackup(backup,preview.revision),/đã thay đổi/);
  assert.throws(()=>restoreBackup(JSON.stringify({...JSON.parse(backup),version:2})),/Phiên bản/);
  full=true;
  assert.throws(()=>restoreBackup(backup),/giữ dữ liệu cũ/);
  assert.equal(localStorage.getItem("vt-garden-water"),"123,124");
  assert.equal(localStorage.getItem("vt-python-passed"),null);
});
