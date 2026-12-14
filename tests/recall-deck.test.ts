import test from "node:test";
import assert from "node:assert/strict";
import {decodeCards,updateCards,recallBatch,recallWeek,destination,type Card} from "../src/lib/recallDeck.ts";
const card={slug:"tim-kiem",title:"Tìm kiếm",question:"Tìm gì?",answer:"Số 2"};
const python:Card={...card,source:"python",href:"/luyen-python/?bai=tim-kiem&tu-viet=1"};
const exam:Card={...python,slug:"hsg-a-tim-kiem",source:"hsg"};
test("Tuần ôn chỉ tính thẻ lật thủ công, không đếm lặp hoặc mất lịch khi sai lại",()=>{
  let rows=updateCards([card],card,"miss",100);
  assert.equal(recallWeek(rows,100).days[6].count,0);
  for(let day=100;day<=110;day++) rows=updateCards(rows,card,"later",day,true);
  rows=updateCards(rows,card,"later",110,true);
  rows=updateCards(rows,card,"miss",110);
  assert.equal(rows[0].reviews?.length,11);
  assert.equal(recallWeek(rows,110).hard[0].misses,7);
  rows=updateCards(rows,card,"remember",110,true);
  assert.equal(recallWeek(rows,110).days[6].count,1);
  assert.deepEqual(recallWeek(rows,110).hard,[]);
  assert.equal(recallWeek(rows,117).days.some(d=>d.count),false);
  assert.deepEqual(decodeCards(JSON.stringify([{...card,reviews:"bad"}])),[card]);
});
test("Lọc theo nguồn, trộn câu khi nhiều lỗi gần đây cùng loại",()=>{
  const games:Card[]=Array.from({length:7},(_,i)=>({...card,source:"game",slug:"g-"+i,href:"/game/arcade/?man="+i}));
  const rows=[card,python,exam,...games];
  assert.deepEqual(recallBatch(rows,""),[games[6],exam,python,card,games[5]]);
  assert.deepEqual(recallBatch(rows,"lesson"),[card]);
  assert.deepEqual(recallBatch(rows,"hsg"),[exam]);
  assert.equal(destination(card),"/bai-hoc/tim-kiem/#lesson-review");
  assert.equal(destination(exam),exam.href);
});
test("Lỗi mới thay thẻ cũ, giải đúng hẹn ôn cả lỗi thi và giữ lại thẻ bài học",()=>{
  const changed={...python,question:"Lỗi mới"};
  const rows=updateCards([card,python,exam],changed,"miss",20000);
  assert.deepEqual(rows,[card,exam,{...changed,schedule:{stage:0,due:20000,last:20000}}]);
  assert.deepEqual(updateCards(rows,changed,"remove"),[card,exam]);
  const scheduled=updateCards(rows,changed,"solved",20000);
  assert.deepEqual(recallBatch(scheduled,"",20000),[card]);
  assert.equal(recallBatch(scheduled,"",20001).length,3);
  assert.deepEqual(decodeCards(JSON.stringify([card,exam,{...python,href:"//example.org"},{...card,source:"game",href:"/game/../page"}])),[card,exam]);
});

test("Sổ ghi một lần mỗi câu theo bài, cập nhật lời giải và giữ đúng thứ tự ôn",()=>{
  const other={...card,slug:"mang"};
  const latest={...card,answer:"Số 3"};
  const rows=updateCards([card,other],latest,"miss",20000);
  assert.equal(rows[1].answer,"Số 3");
  assert.deepEqual(recallBatch(updateCards(rows,latest,"later",20000),"",20000),[other]);
  assert.deepEqual(recallBatch(updateCards(rows,latest,"remember",20000),"",20000),[other]);
  assert.deepEqual(updateCards([],latest,"later"),[]);
});
test("Sổ giữ tối đa 80 câu và bỏ qua bản lưu hỏng",()=>{
  assert.deepEqual(decodeCards("bad"),[]);
  assert.deepEqual(decodeCards(JSON.stringify([null,{},card,{...card,slug:"../"}])),[card]);
  const deck=Array.from({length:81},(_,i)=>({...card,question:String(i)}));
  assert.deepEqual(updateCards(deck.slice(0,80),deck[80],"miss").map(c=>c.question),deck.slice(1).map(c=>c.question));
});
test("Ưu tiên quá hạn, giữ thẻ cũ dù lịch lỗi và không tự tạo thẻ khi làm đúng",()=>{
  const old={...card,slug:"old",schedule:{last:100,due:101,stage:1}};
  const rows=decodeCards(JSON.stringify([old,{...card,schedule:{due:999999}}]));
  assert.deepEqual(recallBatch(rows,"",110),[old,card]);
  assert.deepEqual(updateCards([],card,"remember"),[]);
  assert.equal(updateCards(rows,old,"miss",110).at(-1)?.schedule?.stage,0);
});
