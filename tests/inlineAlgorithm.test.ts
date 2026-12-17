import assert from "node:assert/strict";
import test from "node:test";
import {existsSync} from "node:fs";
import {algorithmSlugs,modeOf,change,firstPass,network,searchTrace} from "../src/lib/inlineAlgorithmModel.ts";

test("Mỗi bàn thuật toán thuộc đúng một bài thật",()=>{
  assert.equal(new Set(algorithmSlugs).size,algorithmSlugs.length);
  for(const slug of algorithmSlugs){
    assert.ok(modeOf(slug));
    assert.ok(existsSync("src/content/lessons/"+slug+".md"),slug);
  }
});
test("Phản ví dụ tham lam và số xu tối ưu",()=>{
  assert.deepEqual(change(6),{greedy:[4,1,1],optimal:[3,3]});
  for(let n=1;n<=15;n++){
    const {greedy,optimal}=change(n);
    for(const plan of [greedy,optimal])assert.equal(plan.reduce((s,x)=>s+x),n);
    for(let a=0;4*a<=n;a++)for(let b=0;3*b<=n-4*a;b++)assert.ok(a+b+n-4*a-3*b>=optimal.length);
  }
});
test("Mọi lần dò vẫn có lựa chọn hợp lệ kể cả khóa vắng mặt",()=>{
  for(const descending of [true,false])for(let n=1;n<=96;n++){
    const {seen,values}=searchTrace(n,descending);
    assert.equal(seen[0],3);
    assert.ok(seen.length===1||seen[1]===1||seen[1]===5);
    assert.equal(values[seen[seen.length-1]]===n,values.includes(n));
  }
});
test("Cạnh âm, đường đồng hạng, cây tối ưu và lượt nổi bọt",()=>{
  assert.deepEqual(network("negative",5).costs,[2,5]);
  assert.deepEqual(network("route",5).costs,[5,5]);
  assert.equal(network("tree",1).best,3);
  assert.deepEqual(firstPass(7),{a:[2,5,3,6,7],swaps:3});
});
