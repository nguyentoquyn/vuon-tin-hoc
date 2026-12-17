import test from "node:test";
import assert from "node:assert/strict";
import {assignDaily,dailySession} from "../src/lib/dailySession.ts";
import type {Card} from "../src/lib/recallDeck.ts";

test("Một bài luyện Python và đề thi dùng chung một lượt ôn, giữ lịch sử từng nguồn",()=>{
  const task:Card={slug:"find",title:"Tìm",question:"Vị trí?",answer:"0",source:"python",href:"/luyen-python/?bai=find"};
  const exam:Card={...task,source:"icpc",href:task.href+"&tu-viet=1",reviews:[-99]};
  const cards=[task,exam];
  const before=structuredClone(cards);
  const picks=dailySession(assignDaily(cards,100),100);
  assert.equal(picks.daily,1);
  assert.equal(picks.pending[0].card.source,"icpc");
  const legacy=cards.map((card,order)=>({...card,daily:{day:100,order,reason:"Ôn",done:order===1}}));
  const resumed=dailySession(legacy,100);
  assert.equal(resumed.completed,1);
  assert.equal(resumed.pending.length,0);
  assert.deepEqual(cards,before);
});
