import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {cases} from "../src/lib/counterCases.ts";
import {differs,parseSequence,searchExample,shrink} from "../src/lib/counterSearch.ts";

assert(cases.length>0);
assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);

// Short exhaustive inputs catch boundary and duplicate-handling mistakes.
// Longer samples are seeded for reproducibility on every developer machine.
function* inputs({min,max,example,witness}){
  yield example;
  yield witness;
  for(let x=min;x<=max;x++){
    yield [x];
    for(let y=min;y<=max;y++)yield [x,y];
  }
  let seed=4231;
  for(let n=3;n<=8;n++){
    yield Array(n).fill(min);
    yield Array(n).fill(max);
    yield Array.from({length:n},(_,i)=>i%2?min:max);
    for(let t=0;t<32;t++){
      const a=Array.from({length:n},()=>{
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        return min+Math.floor(seed/2**32*(max-min+1));
      });
      if(t%3===0)a.sort((a,b)=>a-b);
      if(t%3===1)a.sort((a,b)=>b-a);
      yield a;
    }
  }
}

let total=0;
const batches=cases.map(c=>{
  const {id,min,max,code,fix}=c;
  assert.match(id,/^[a-z0-9-]+$/);
  for(const field of ["title","topic","level","goal","code","fix","hint","why"])assert(c[field]?.trim(),id+" "+field);
  assert(Number.isInteger(min)&&Number.isInteger(max)&&min<=max,id);
  assert.deepEqual(parseSequence(c.example.join(", "),c),c.example);
  for(const invalid of ["",String(min-1),String(max+1),Array(9).fill(min).join(" "),"2.5"])
    assert.equal(parseSequence(invalid,c),null,id);
  const found=searchExample(c);
  assert(found.tested<=2500&&differs(c,found.a),id+" search");
  const reduced=shrink(c,c.witness);
  assert(reduced.length>0&&reduced.length<=c.witness.length&&differs(c,reduced),id+" reduction");
  if(reduced.length>1)for(let i=0;i<reduced.length;i++)
    assert(!differs(c,reduced.filter((_,j)=>j!==i)),id+" redundant element");
  const rows=[];
  for(const a of inputs(c)){
    assert(a.length>=1&&a.length<=8&&a.every(x=>Number.isInteger(x)&&x>=min&&x<=max),id);
    const wrong=c.wrong(Object.freeze([...a])),right=c.right(Object.freeze([...a]));
    assert(Number.isFinite(wrong)&&Number.isFinite(right),id+" "+a);
    if(a===c.example)assert(wrong===right,id+" example");
    if(a===c.witness)assert(wrong!==right,id+" witness");
    rows.push([a,wrong,right]);
    total++;
  }
  return {id,code,fix,rows};
});
const result=spawnSync("python",["-I","-B","-X","utf8","-c",String.raw`
import contextlib, io, json, sys
for case in json.load(sys.stdin):
    for column, key in enumerate(("code","fix"), 1):
        script = compile(case[key], case["id"]+"."+key, "exec")
        for row in case["rows"]:
            output = io.StringIO()
            with contextlib.redirect_stdout(output):
                exec(script, {"a": row[0].copy()})
            value = output.getvalue().strip()
            if float(value) != row[column]:
                raise AssertionError((case["id"], key, row[0], value, row[column]))
`],{encoding:"utf8",input:JSON.stringify(batches),timeout:30000});
assert.equal(result.status,0,result.stderr||String(result.error));
console.log("PASS",cases.length,"cases,",total,"inputs,",2*total,"Python/TypeScript comparisons");
