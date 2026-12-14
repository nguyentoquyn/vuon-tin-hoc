import test from "node:test";
import assert from "node:assert/strict";
import {decodePins,updatePins} from "../src/lib/readingPins.ts";

const pin={path:"/bai-hoc/tim-kiem/",section:"abc",title:"Tìm kiếm",label:"Ví dụ",note:""};
const highlight={...pin,id:"a-1",quote:"Tìm",block:0,start:1,end:4,color:"mint",bold:true};
test("Ghim mục và nhiều đoạn ghi chú độc lập kể cả trước tiêu đề đầu",()=>{
  const two={...highlight,id:"b",section:""};
  const all=decodePins(JSON.stringify([pin,highlight,two]));
  assert.deepEqual(all,[pin,highlight,two]);
  const edited={...highlight,note:"Ôn lại"};
  assert.deepEqual(updatePins(all,edited),[edited,pin,two]);
  assert.deepEqual(updatePins(all,highlight,true),[pin,two]);
});
test("Bỏ qua vị trí và liên kết ghim không hợp lệ",()=>{
  for(const patch of [{path:"//bad/"},{start:-1},{end:30},{quote:5},{id:"x#y"},{color:"other"},{block:1.5}]){
    assert.deepEqual(decodePins(JSON.stringify([{...highlight,...patch},pin])),[pin]);
  }
});
