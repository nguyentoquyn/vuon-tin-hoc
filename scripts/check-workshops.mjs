import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {loadPyodide} from "pyodide";
import {workshops} from "../src/lib/workshopData.ts";
const py=await loadPyodide();
py.runPython(readFileSync("src/lib/pythonJudge.py","utf8"));
assert.equal(new Set(workshops.map(w=>w.id)).size,workshops.length);
let count=0;
for(const w of workshops){
  assert.match(w.id,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.equal(w.steps.length,3);
  let previous=w.starter;
  for(const s of w.steps){
    assert.equal(new Set(s.tests.map(t=>t[0])).size,3);
    let changed=false;
    for(const [input,expected] of s.tests){
      py.globals.set("_data",input);
      py.globals.set("_expected",expected);
      function passes(code){
        py.globals.set("_program",code);
        return JSON.parse(py.runPython("judge_python(_program,_data,_expected)")).passed;
      }
      assert(passes(s.solution),w.name+" · "+s.title);
      if(!passes(previous))changed=true;
      count++;
    }
    assert(changed,w.name+" · "+s.title);
    previous=s.solution;
  }
}
console.log("PASS",workshops.length,"projects,",count,"tests");
