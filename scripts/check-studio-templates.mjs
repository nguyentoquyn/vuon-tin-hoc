import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {loadPyodide} from "pyodide";
import {templates} from "../src/lib/studioTemplates.ts";

for(const field of ["name","code"]){
  const seen=new Set();
  for(const p of templates){
    const key=p[field].trim();
    assert(key&&!seen.has(key),p.name);
    seen.add(key);
  }
}
const counts={};
for(const p of templates){
  assert(p.name.length<=60&&p.code.length<=12000&&p.input.length<=4000&&p.idea.trim()&&p.topic.trim(),p.name);
  assert(["Cơ bản","THPT","HSG","ICPC"].includes(p.level),p.name);
  counts[p.level]=(counts[p.level]??0)+1;
}
const result=spawnSync("python",["-B","-X","utf8","-c",String.raw`
import sys, json, io, contextlib
sys.path.insert(0,"src/lib")
from pythonTrace import trace_python
failed=[]
outputs=[]
for p in json.load(sys.stdin):
    original=sys.stdin
    try:
        t=json.loads(trace_python(p["code"],stdin=p["input"]))
        assert not (t["error"] or t["truncated"] or t["outputClipped"]), t["error"] or "limit"
        sys.stdin=io.StringIO(p["input"])
        out=io.StringIO()
        with contextlib.redirect_stdout(out):
            exec(p["code"],{})
        assert out.getvalue().strip() and out.getvalue()==t["frames"][-1]["output"],"output mismatch"
        outputs.append(out.getvalue())
    except Exception as e:
        failed.append((p["name"],str(e)))
    finally:
        sys.stdin=original
assert not failed,failed
print(json.dumps(outputs))
`],{input:JSON.stringify(templates),encoding:"utf8",timeout:30000});
assert.equal(result.status,0,result.stderr||String(result.error));
const outputs=JSON.parse(result.stdout);
const py=await loadPyodide();
py.runPython(readFileSync("src/lib/pythonTrace.py","utf8"));
for(const [i,p] of templates.entries()){
  py.globals.set("_code",p.code);
  py.globals.set("_input",p.input);
  const trace=JSON.parse(py.runPython("trace_python(_code,stdin=_input)"));
  assert(!trace.error&&!trace.truncated&&!trace.outputClipped,p.name);
  assert.equal(trace.frames.at(-1).output,outputs[i],p.name);
}
console.log(templates.length,"samples",new Set(templates.map(p=>p.topic)).size,"topics",counts);
