import assert from "node:assert/strict";
import {saveProject, listProjects, deleteProject, projectPrefix, parseProject} from "../src/lib/playProjects.ts";
import {exportBackup, restoreBackup, inspectBackup} from "../src/lib/studyBackup.ts";
import {clearLearningData} from "../src/lib/clearLearningData.ts";
import {webKey,validSites} from "../src/lib/webProjects.ts";

class MemoryStore {
  getItem(k) { return this[k] ?? null; }
  setItem(k,v) { this[k]=v; }
  removeItem(k) { delete this[k]; }
}
for (const key of ["localStorage","sessionStorage"]) {
  Object.defineProperty(globalThis,key,{value:new MemoryStore()});
}
const a={id:crypto.randomUUID(),name:"Vườn Tin Học",code:"print(input())",input:"Bíp\n",updated:1};
const b={...a,id:crypto.randomUUID(),updated:2,code:"",input:""};
saveProject(a);
saveProject(b);
assert.deepEqual(listProjects(),[b,a]);
const edit={...a,updated:3,code:"print(2)",workshop:{id:"tiet-kiem",completed:2}};
saveProject(edit);
assert.deepEqual(listProjects(),[edit,b]);
for(const patch of [{id:"bad"},{name:" "},{name:"A".repeat(61)},{code:"A".repeat(12001)},
  {input:"A".repeat(4001)},{updated:-1},{updated:1e20}]) {
  assert.throws(()=>saveProject({...a,...patch}));
}
assert.throws(()=>parseProject(projectPrefix+a.id,JSON.stringify(b)));
for(const workshop of [null,{}, {id:"Bad",completed:0},{id:"../a",completed:1},
  ...[-1,0.5,"2",4].map(completed=>({id:"tiet-kiem",completed}))]){
  assert.throws(()=>saveProject({...a,workshop}),/Tiến độ/);
  assert.throws(()=>parseProject(projectPrefix+a.id,JSON.stringify({...a,workshop})),/Tiến độ/);
}
localStorage.setItem("other","keep");
const site={id:crypto.randomUUID(),name:"Trang lớp",html:"<h1>12A</h1>",css:"",js:"console.log(1)"};
assert(validSites([site]));
assert(!validSites([site,site]));
assert(!validSites([{...site,js:42}]));
localStorage.setItem(webKey,JSON.stringify([site]));
const backup=exportBackup();
assert.equal(inspectBackup(backup),3);
localStorage.removeItem(webKey);
deleteProject(a.id);
assert.deepEqual(listProjects(),[b]);
localStorage.setItem(projectPrefix+a.id,"{");
assert.deepEqual(listProjects(),[b]);
assert.throws(()=>exportBackup());
restoreBackup(backup);
assert.deepEqual(JSON.parse(localStorage.getItem(webKey)),[site]);
assert.deepEqual(listProjects(),[edit,b]);
clearLearningData(globalThis,new Set(["history"]));
assert.equal(listProjects().length,2);
clearLearningData(globalThis,new Set(["progress"]));
assert.equal(localStorage.getItem(webKey),null);
assert.deepEqual(listProjects(),[]);
assert.equal(localStorage.getItem("other"),"keep");
localStorage.setItem=()=>{throw Error("quota")};
assert.throws(()=>saveProject(a),/Chưa lưu/);
console.log("PASS projects, validation, backup, restore, privacy and storage failures");
