import assert from "node:assert/strict";
import test from "node:test";
import {existsSync} from "node:fs";
import {arrangements} from "../src/lib/inlineArrangeData.ts";

test("Ghép thẻ có đích duy nhất và trỏ tới bài thật",()=>{
  assert.ok(arrangements.size>=62);
  for(const [slug,{pieces,slots,question,why}] of arrangements){
    assert.ok(existsSync("src/content/lessons/"+slug+".md"),slug);
    assert.equal(new Set(pieces).size,3,slug);
    assert.equal(new Set(slots).size,3,slug);
    assert.ok([question,why,...slots,...pieces].every(s=>s.trim()),slug);
  }
});

test("Bảng JOIN có cùng mã ở đúng một hàng bên kia",()=>{
  for(const [slug,{pieces,slots,kind}] of arrangements){
    if(kind!=="join")continue;
    const keys=pieces.map(s=>s.split(" · ")[1]);
    assert.equal(new Set(keys).size,3,slug);
    assert.deepEqual(keys,slots.map(s=>s.split(" · ")[0]),slug);
  }
});
