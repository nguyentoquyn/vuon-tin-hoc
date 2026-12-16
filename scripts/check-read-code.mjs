import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {readings} from "../src/lib/readCode.ts";

assert.equal(new Set(readings.map(r=>r.id)).size,readings.length);
assert.equal(new Set(readings.map(r=>r.code.trim())).size,readings.length);
for(const r of readings){
  assert.match(r.id,/^[a-z0-9-]+$/);
  assert.ok(r.title&&r.why&&r.modify&&r.topic,r.id);
}
const check=spawnSync("python",["-B","-X","utf8","-c",String.raw`
import sys,json,contextlib,io
sys.path.insert(0,"src/lib")
from pythonTrace import trace_python
items=json.load(sys.stdin)
outputs=[]
for r in items:
    t=json.loads(trace_python(r["code"]))
    assert not (t["error"] or t["truncated"] or t["outputClipped"]),(r["id"],t["error"])
    result=t["frames"][-1]["output"]
    actual=io.StringIO()
    with contextlib.redirect_stdout(actual):
        exec(r["code"],{})
    assert result==actual.getvalue() and result.strip(),r["id"]
    outputs.append(result.removesuffix("\n"))
print(json.dumps(outputs))
`],{input:JSON.stringify(readings),encoding:"utf8",timeout:30000});
assert.equal(check.status,0,check.stderr||String(check.error));
export const answers=JSON.parse(check.stdout);
console.log(readings.length,"readings passed",Object.fromEntries(["THPT","HSG","ICPC"].map(l=>[l,readings.filter(r=>r.level===l).length])));
