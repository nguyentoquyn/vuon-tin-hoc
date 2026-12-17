import test from "node:test";
import assert from "node:assert/strict";
import {advancedLabs} from "../src/lib/advanced.ts";
import {frameChanges} from "../src/lib/frameChanges.ts";

test("BFS discovers node 2 at distance one",()=>{
  const lab=advancedLabs.find(l=>l.slug==="bfs")!;
  const frames=lab.run(lab.examples[0].input);
  assert.deepEqual(frameChanges(frames[2],frames[3]).at(-1),{label:"Ô 2",before:"∞",after:"1"});
});

test("Adjacent comparisons survive rewind without modifying traces",()=>{
  for(const lab of advancedLabs)for(const {input} of lab.examples){
    const frames=lab.run(input);
    const snapshot=JSON.stringify(frames);
    const rows=frames.slice(1).map((f,i)=>frameChanges(frames[i],f));
    for(let i=frames.length-1;i>0;i--){
      assert.deepEqual(frameChanges(frames[i-1],frames[i]),rows[i-1],lab.slug);
      for(const row of rows[i-1])assert.notEqual(row.before,row.after);
    }
    assert.equal(JSON.stringify(frames),snapshot,lab.slug);
  }
});
