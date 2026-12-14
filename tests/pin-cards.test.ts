import assert from "node:assert/strict";
import test from "node:test";
import {addPinCard,pinCard} from "../src/lib/pinCards.ts";
import {decodeCards,destination,limit,recallBatch,updateCards} from "../src/lib/recallDeck.ts";
import {assignDaily,dailySession} from "../src/lib/dailySession.ts";

const pin={path:"/bai-hoc/tim-kiem/",title:"Tìm kiếm",label:"Tìm nhị phân",section:"ví-dụ",note:"Dãy đã sắp xếp"};
const mark={...pin,id:"a-1",section:"",quote:"Đã sắp xếp"};
const existing={title:pin.title,slug:"tim-kiem",question:"Điều kiện?",answer:pin.note};
const card=pinCard(mark,"  Khi nào dùng? ",pin.note);

test("Câu sai tự động không ghi đè hoặc loại thẻ tự tạo",()=>{
  const sameText={...existing,question:card.question};
  const rows=updateCards([card],sameText,"miss",100);
  assert.equal(rows.length,2);
  assert.deepEqual(updateCards(rows,sameText,"remove",100),[card]);
  const full=Array.from({length:limit},(_,i)=>({...card,origin:"mark-"+i,question:String(i)}));
  assert.equal(updateCards(full,existing,"miss",100),full);
  const mixed=updateCards([...full.slice(1),existing],sameText,"miss",100);
  assert.deepEqual(mixed.slice(0,-1),full.slice(1));
});

test("Thẻ ghim giữ đúng mục hoặc đoạn tô, không mang theo dữ liệu riêng khác",()=>{
  assert.equal(pinCard(pin,"Câu hỏi",pin.note).origin,pin.section);
  assert.equal(destination(pinCard(pin,"Câu hỏi",pin.note)),pin.path+"#"+encodeURIComponent(pin.section));
  assert.equal(destination(card),pin.path+"#vt-mark-a-1");
  assert.deepEqual(card,{source:"lesson",slug:"tim-kiem",title:pin.title,topic:pin.label,
    origin:"vt-mark-a-1",question:"Khi nào dùng?",answer:pin.note});
  const rows=addPinCard([],card,100);
  assert.deepEqual(decodeCards(JSON.stringify(rows)),rows);
  assert.deepEqual(recallBatch(rows,"lesson",100),rows);
  assert.equal(rows[0].reviews,undefined);
  assert.equal(rows[0].schedule?.due,100);
  assert.deepEqual(updateCards(rows,card,"later",100,true)[0].reviews,[-100]);
  assert.equal(updateCards(rows,card,"remember",100,true)[0].schedule?.due,101);
});

test("Tạo thẻ không đổi phiên đang ôn, không ghi đè câu trùng và không đẩy thẻ cũ ra",()=>{
  const session=assignDaily([existing],100);
  const rows=addPinCard(session,card,100);
  assert.deepEqual(dailySession(rows,100),dailySession(session,100));
  assert.throws(()=>addPinCard(rows,{...card,question:"Một ý khác?"},100),/đã có thẻ/);
  assert.throws(()=>addPinCard(rows,{...card,origin:"khác",question:existing.question},100),/cùng câu hỏi/);
  assert.equal(addPinCard(rows,{...card,slug:"sap-xep"},100).length,3);
  const full=Array.from({length:limit},(_,i)=>({...existing,question:String(i)}));
  const before=structuredClone(full);
  assert.throws(()=>addPinCard(full,card,100),/đã đủ/);
  assert.deepEqual(full,before);
});

test("Từ chối nguồn không phải bài học, nội dung rỗng hoặc quá dài",()=>{
  for(const path of ["//example.org/","/bai-hoc/../","/game/a/","/bai-hoc/x/#y","/bai-hoc/"+"a".repeat(241)+"/"])
    assert.throws(()=>pinCard({...pin,path},"Câu hỏi",pin.note));
  for(const invalid of [" ","\n","x".repeat(4001)]) {
    assert.throws(()=>pinCard(pin,invalid,pin.note));
    assert.throws(()=>pinCard(pin,"Câu hỏi",invalid));
  }
  assert.equal(pinCard(pin,"Hỏi","x".repeat(4000)).answer.length,4000);
});
