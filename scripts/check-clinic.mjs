import {cases, wards} from "../src/lib/clinicCases.ts";
import {spawnSync} from "node:child_process";
import assert from "node:assert/strict";

assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);
for(const c of cases){
  assert.match(c.id,/^[a-z0-9-]+$/);
  assert.equal(c.hints.length,3,c.id);
  assert.ok(new Set(c.tests.map(t=>t.input)).size>=3,c.id);
  assert.equal(new Set(c.hints.map(h=>h.trim())).size,3,c.id);
  if(!wards[0].items.includes(c)){
    const before=c.code.split("\n"),after=c.solution.split("\n");
    const changes=before.filter((line,i)=>line!==after[i]).length+Math.max(0,after.length-before.length);
    assert.ok(changes>=2,"Chưa đủ hai dòng thay đổi ở "+c.id);
  }
  assert.ok(c.task && c.why && c.title && c.code!==c.solution,c.id);
}
const result=spawnSync("python",["-B","-X","utf8","-c",String.raw`
import sys,json
sys.path.insert(0,'src/lib')
from pythonJudge import judge_python
for c in json.load(sys.stdin):
    for i,t in enumerate(c['tests']):
        run=lambda code:json.loads(judge_python(code,t['input'],t['expected']))
        fixed=run(c['solution'])
        assert fixed['passed'],(c['id'],i,fixed)
        if i==0:
            original=run(c['code'])
            assert not original['passed'],c['id']
            actual=original.get('actual','').strip()
            assert c['symptom'].strip()==actual or c['symptom'] in original.get('problem',''),(c['id'],original,c['symptom'])
`],{input:JSON.stringify(cases),encoding:"utf8",timeout:30000});
assert.equal(result.status,0,result.stderr||String(result.error));
console.log(wards.map(w=>[w.name,w.items.length]),cases.length,"cases",cases.reduce((n,c)=>n+c.tests.length,0),"tests passed");
