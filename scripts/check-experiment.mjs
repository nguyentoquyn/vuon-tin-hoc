import assert from "node:assert/strict";
import { sorts, graphs, decodeSetup, example } from "../src/lib/experiment.ts";
import { sortTrace } from "../src/lib/sortExperiment.ts";
import { graphTrace } from "../src/lib/graphExperiment.ts";

const encode = setup => "#lab1=" + encodeURIComponent(JSON.stringify(setup));
assert.deepEqual(decodeSetup(encode(example)), example);
assert.equal(decodeSetup(encode({ ...example, ids: ["dfs", "quick"] })), null);
assert.equal(decodeSetup("#lab1=%"), null);
let cases = 0;
for (const id of sorts) {
  for (let n = 2; n <= 20; n++) {
    for (const input of [
      Array(n).fill(7),
      Array.from({ length: n }, (_, i) => n - i),
      Array.from({ length: n }, (_, i) => i + 1),
      Array.from({ length: n }, (_, i) => 1 + (i * i + n) % 9)
    ]) {
      const expected = [...input].sort((a,b) => a - b);
      const frames = sortTrace(id, Object.freeze(input));
      assert.deepEqual(frames.at(-1).values, expected, id);
      assert.deepEqual(frames[0].values, input);
      cases++;
    }
  }
}

const graph = {
  nodes: example.graph.nodes.slice(0,4),
  edges: [{a:0,b:1,w:8},{a:0,b:2,w:1},{a:1,b:2,w:2}]
};
const results = {
  bfs: [0,1,1,Infinity],
  dfs: [0,1,2,Infinity],
  dijkstra: [0,3,1,Infinity]
};
for (const id of graphs) {
  const last = graphTrace(id,graph).at(-1);
  assert.deepEqual(last.values,results[id]);
  assert.equal(last.ops,6);
  assert.equal(graphTrace(id,{nodes:[],edges:[]}).length,1);
}
console.log(cases, "sorts passed. Graph traversal, shortest paths and sharing passed.");

import {groups} from "../src/lib/experiment.ts";
import {treeTrace} from "../src/lib/treeLab.ts";
import {networkTrace} from "../src/lib/networkLab.ts";
import {dpTrace} from "../src/lib/dpLab.ts";
import {structureTrace} from "../src/lib/structureLab.ts";

const all = groups.flatMap(group => group.options);
assert.equal(new Set(all).size, all.length);
for (const [mode,group] of groups.entries()) {
  for (const id of group.options) {
    const ids = [id,group.options.find(other=>other!==id)];
    assert.deepEqual(decodeSetup(encode({...example,ids})).ids, ids);
    const frames = group.trace ? group.trace(id,example.values) : mode===0 ? sortTrace(id,example.values)
      : mode===1 ? (graphs.includes(id)?graphTrace:networkTrace)(id,example.graph)
      : mode===2 ? treeTrace(id,example.graph)
      : (mode===3?dpTrace:structureTrace)(id,example.values);
    assert.ok(frames.length>1,id);
    for(const f of frames){
      assert.ok(f.note && [f.ops,f.space,f.writes].every(Number.isFinite),id);
      assert.ok(f.active.every(i=>i>=0&&i<f.values.length),id);
      assert.ok(!f.edges || f.edges.every(i=>example.graph.edges[i]),id);
    }
  }
}
for(let n=2;n<=20;n++){
  const a=Array.from({length:n},(_,i)=>1+(i*i+n)%7);
  const results=id=>structureTrace(id,a).at(-1).note.split("— ")[1].slice(0,-1).split(", ").map(Number);
  for (const [id,fn] of Object.entries({
    heapMax:p=>Math.max(...p),stackMin:p=>Math.min(...p),
    bitSum:p=>p.reduce((a,b)=>a+b),bitXor:p=>p.reduce((a,b)=>a^b),
    rankStream:p=>1+p.filter(v=>v<p.at(-1)).length,
    prevLess:p=>1+p.findLastIndex(v=>v<p.at(-1)),
    windowMax:p=>Math.max(...p.slice(-3))
  }))assert.deepEqual(results(id),a.map((_,i)=>fn(a.slice(0,i+1))),id);
}
console.log(all.length,"algorithms passed.");
for(const group of groups.filter(g=>g.trace)){
  assert.ok(group.pair.every(id=>group.options.includes(id)));
  for(const id of group.options){
    for(const a of [[1,1],[99,1],[1,99],group.sample,Array(20).fill(99)]){
      const frames=group.trace(id,a.slice());
      assert.ok(frames.length>1,id);
      for(const f of frames){
        assert.ok(f.values.every(Number.isFinite),id);
        assert.ok(f.active.every(i=>i>=0&&i<f.values.length),id);
      }
    }
  }
}
const bag=groups.find(g=>g.options.includes("bagOnce"));
for(let t=1;t<=24;t++){
  const a=[2,3,5,7,9];
  const sums=a.reduce((s,x)=>s.concat(s.map(v=>v+x)),[0]);
  const answer=id=>bag.trace(id,[t,...a]).at(-1).values[t];
  assert.equal(answer("bagOnce"),Math.max(...sums.filter(x=>x<=t)));
  assert.equal(answer("bagSubset"),sums.filter(x=>x===t).length);
  assert.equal(answer("bagReach"),Number(sums.includes(t)));
  assert.equal(answer("bagSigned"),sums.filter(x=>2*x-26===t).length);
}
