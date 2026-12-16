import test from "node:test";
import assert from "node:assert/strict";
import {parseFolio,folioKey,type Piece} from "../src/lib/folioStore.ts";
import {renderFolio} from "../src/lib/folioExport.ts";
import {exportBackup,restoreBackup} from "../src/lib/studyBackup.ts";
import {clearLearningData} from "../src/lib/clearLearningData.ts";
const item:Piece={id:crypto.randomUUID(),kind:"web",title:"<h1>Trang lớp</h1>",note:"Bài 1",files:[{name:"index.html",text:"</code><script>alert(1)</script>"}]};
const title="Hồ sơ";
const raw=JSON.stringify({title,items:[item]});
test("Portfolio validates snapshots and exports only inert content",()=>{
  assert.deepEqual(parseFolio(raw).items,[item]);
  assert.throws(()=>parseFolio(JSON.stringify({title,items:[item,item]})));
  assert.throws(()=>parseFolio(JSON.stringify({title,items:[{...item,files:[null]}]})));
  const html=renderFolio(title,[item]);
  assert(!html.includes("<script>")&&!html.includes(item.id));
  assert(html.includes("&lt;script&gt;"));
});
test("Portfolio backup and local removal",()=>{
  class Store{
    [key:string]:unknown;
    getItem(k:string){return this[k]??null}
    setItem(k:string,v:string){this[k]=v}
    removeItem(k:string){delete this[k]}
  }
  for(const key of ["localStorage","sessionStorage"])Object.defineProperty(globalThis,key,{value:new Store(),configurable:true});
  localStorage.setItem(folioKey,raw);
  const backup=exportBackup();
  clearLearningData(globalThis,new Set(["progress"]));
  assert.equal(localStorage.getItem(folioKey),null);
  restoreBackup(backup);
  assert.deepEqual(parseFolio(localStorage.getItem(folioKey)!).items,[item]);
});
