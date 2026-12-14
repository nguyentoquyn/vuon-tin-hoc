import test from "node:test";
import assert from "node:assert/strict";
import {assignDaily,dailySession} from "../src/lib/dailySession.ts";
import {decodeCards,updateCards} from "../src/lib/recallDeck.ts";

test("Giữ thứ tự phiên đang ôn trước lỗi mới, phục hồi và tạo phiên hôm sau",()=>{
  const seed=Array.from({length:7},(_,i)=>({slug:"b-"+i,title:"Bài "+i,question:"Q",answer:"A"}));
  const rows=assignDaily(seed,100);
  const {pending}=dailySession(rows,100);
  assert.equal(pending.length,5);
  const first=pending[0].card;
  let current=updateCards(rows,first,"remember",100,true);
  current=updateCards(current,{...first,slug:"new",daily:undefined},"miss",100);
  current=decodeCards(JSON.stringify(current));
  const resumed=dailySession(current,100);
  assert.equal(resumed.completed,1);
  assert.deepEqual(resumed.pending,pending.slice(1));
  for(const pick of resumed.pending) current=updateCards(current,pick.card,"later",100,true);
  assert.equal(dailySession(current,100).pending.length,0);
  assert.equal(dailySession(current,101).pending.length,5);
});
test("Thẻ lỗi định dạng phiên vẫn ôn được",()=>{
  const rows=decodeCards(JSON.stringify([{slug:"a",title:"Bài",question:"Câu",answer:"A",daily:{day:99,order:0,reason:1}}]));
  assert.equal(rows[0].daily,undefined);
  assert.equal(dailySession(rows,100).daily,1);
});
