import test from "node:test";
import assert from "node:assert/strict";
import {presets,logicDataset,validLogic,truth,gates} from "../src/lib/logicModel.ts";
import {parseCsv,numeric,statistics,validData} from "../src/lib/dataModel.ts";
import {exportBackup,restoreBackup} from "../src/lib/studyBackup.ts";
import {clearLearningData} from "../src/lib/clearLearningData.ts";

test("Truth tables include every bit combination, reject cycles and invalid wires",()=>{
  const base=presets[0].model;
  const outputs=["0001","0111","1100","0110","1110","1000","1001"];
  gates.forEach((op,i)=>assert.equal(truth({...base,gates:[{op,a:0,b:1}]}).map(r=>r.at(-1)).join(""),outputs[i]));
  for(const a of [-1,2,3,4])assert(!validLogic({...base,gates:[{op:"AND",a,b:1}]}));
  for(const [i,p] of presets.entries()){
    const data=logicDataset(p.model);
    assert(validData(data));
    assert.equal(data.rows.length,p.model.three?8:4);
    assert.equal(data.rows.map(r=>r.at(-1)).join(""),["0001","0110","0010","00010111","01101001"][i]);
  }
});

test("CSV quoting, separators, decimal commas, missing values and median",()=>{
  const t=parseCsv('\uFEFFTên;Điểm\r\n"An; Bình";2,5\r\n"Chi\nLan";-1');
  assert.deepEqual(t.rows,[["An; Bình","2,5"],["Chi\nLan","-1"]]);
  assert.deepEqual(parseCsv('a,b\n"c""d",4').rows,[['c"d',"4"]]);
  assert.throws(()=>parseCsv("a,b\n1,2,3"));
  assert.equal(numeric(""),null);
  assert.equal(numeric("2,5"),2.5);
  assert.deepEqual(statistics([8,1,3,4]),[16,4,3.5,1,8]);
});

test("Saved circuits and sheets survive backup, clear and restore",()=>{
  class Store{
    [key:string]:unknown;
    getItem(k:string){return this[k]??null}
    setItem(k:string,v:string){this[k]=v}
    removeItem(k:string){delete this[k]}
  }
  for(const key of ["localStorage","sessionStorage"])Object.defineProperty(globalThis,key,{value:new Store(),configurable:true});
  const circuit=presets[1].model;
  localStorage.setItem("vt-logic-1",JSON.stringify(circuit));
  localStorage.setItem("vt-data-studio-1",JSON.stringify(logicDataset(circuit)));
  const backup=exportBackup();
  clearLearningData(globalThis,new Set(["progress"]));
  assert.equal(Object.keys(localStorage).length,0);
  restoreBackup(backup);
  assert.deepEqual(JSON.parse(localStorage.getItem("vt-logic-1")!),circuit);
  assert.deepEqual(JSON.parse(localStorage.getItem("vt-data-studio-1")!),logicDataset(circuit));
  localStorage.setItem("vt-data-studio-1","{}");
  assert.throws(()=>exportBackup());
});
