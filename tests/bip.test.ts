import assert from "node:assert/strict";
import test from "node:test";
import {readFileSync} from "node:fs";
import {bipPoses,puzzlePose} from "../src/lib/bip.ts";

test("Mỗi tư thế Bíp có chỉ dẫn chuyển động và có thể tắt",()=>{
  const css=readFileSync("src/styles/bip-motion.css","utf8");
  assert.equal(new Set(bipPoses).size,30);
  for(const pose of bipPoses){
    const rule=css.split("[data-pose="+pose+"] {")[1]?.split("}")[0];
    assert.match(rule??"",/--bip-[\w-]+:bip-/,pose);
  }
  assert.match(css,/prefers-reduced-motion:no-preference/);
  assert.match(css,/not\(\[data-lite\]\)/);
  assert.match(css,/not\(\[data-still\]\)/);
});
test("Bíp khuyến khích khi sai tiếp, mừng khi tự sửa và nhận biết chuỗi đúng",()=>{
  assert.equal(puzzlePose(false,false,0),"miss");
  assert.equal(puzzlePose(false,true,0),"encourage");
  assert.equal(puzzlePose(true,true,0),"celebrate");
  assert.equal(puzzlePose(true,false,1),"correct");
  assert.equal(puzzlePose(true,false,2),"streak");
});
