import test from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {exercises,pythonSlugs} from "../src/lib/inlinePythonModel.ts";

test("Mỗi tương tác Python có bài thật và đủ dữ liệu cho mọi nấc kéo",()=>{
  for(const slug of pythonSlugs){
    assert.ok(existsSync("src/content/lessons/"+slug+".md"),slug);
    const ex=exercises[slug];
    assert.ok(ex.min<=ex.start&&ex.start<=ex.max);
    for(let i=ex.min;i<=ex.max;i++){
      const t=ex.trace(i);
      assert.ok(t.code&&t.why&&Number.isInteger(t.answer));
      assert.equal(t.labels.length,t.values.length);
      if(!t.repair)assert.equal(t.values.at(-1)??0,t.answer);
    }
  }
});
test("Tin 10 · cận loại trừ và điểm dừng while",()=>{
  const sum=exercises["a6-g10-for-tich-luy-vong-lap"].trace;
  assert.deepEqual(sum(11).values,[2,6,12,20,30]);
  assert.equal(sum(10).answer,20);
  assert.equal(sum(2).answer,0);
  assert.equal(exercises["a6-g10-while-diem-dung-trang-thai"].trace(20).answer,21);
  assert.equal(exercises["python-vong-lap-while"].trace(0).answer,1);
  assert.equal(exercises["vong-lap-long-nhau"].trace(3).answer,12);
});
test("Điểm và nhiệt độ ngay trên biên",()=>{
  for(const [n,result] of [[4,0],[5,1],[7,1],[8,2]])assert.equal(exercises["a6-g10-if-phan-loai-ket-qua"].trace(n).answer,result);
  assert.deepEqual(exercises["a6-g10-kiem-thu-bang-ca-bien"].trace(30).values,[0,0,1]);
  assert.deepEqual(exercises["kiem-thu-gia-tri-bien"].trace(5).values,[0,1,1]);
});
