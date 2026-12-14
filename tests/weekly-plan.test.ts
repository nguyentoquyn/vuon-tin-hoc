import assert from "node:assert/strict";
import test from "node:test";
import {assignDaily,dailySession} from "../src/lib/dailySession.ts";
import {updateCards,type Card} from "../src/lib/recallDeck.ts";
import {focusTopic,weeklyPlan} from "../src/lib/weeklyPlan.ts";

const card=(slug:string,props:Partial<Card>={}):Card=>({
  slug,title:slug,question:"Ôn "+slug,answer:"Lời giải",...props
});
const today=100;

test("Tuần tới bắt đầu thứ Hai, nối lịch ôn qua tuần và giữ nguyên sổ",()=>{
  const a=card("a");
  // Day 101 is Sunday. The intervening recall must count in the forecast.
  const week=weeklyPlan([a],101,true);
  assert.deepEqual(week.map(d=>d.day),[102,103,104,105,106,107,108]);
  assert.deepEqual(week.map(d=>d.remaining),[1,0,0,1,0,0,0]);
  assert.equal(weeklyPlan([a],102,true)[0].day,109);
  assert.equal(a.schedule,undefined);
});

test("Ưu tiên chuyên đề yếu tuần trước khi lỗi đã ngoài cửa sổ 7 ngày",()=>{
  const rows=[card("a"),card("b",{reviews:[-95]})];
  assert.equal(weeklyPlan(rows,107)[0].topics[0],"b");
  assert.equal(weeklyPlan(rows,109)[0].topics[0],"a");
});

test("Lịch 7 ngày giữ ngày nghỉ, không kéo sớm thẻ chưa đến hạn",()=>{
  const early=card("early",{schedule:{last:100,due:107,stage:3}});
  const week=weeklyPlan([early],today);
  assert.deepEqual(week.map(d=>d.day),[100,101,102,103,104,105,106]);
  assert.deepEqual(week,weeklyPlan([],today));
  assert(week.every(d=>!d.remaining && !d.done && !d.cards.length && !d.topics.length));
  assert.equal(weeklyPlan([early],101)[6].remaining,1);
});

test("Dự báo chu kỳ nhớ đúng cho thẻ cũ, tính lại sau khi chọn chưa nhớ",()=>{
  const a=card("a");
  const forecast=weeklyPlan([a],today);
  assert.deepEqual(forecast.map(d=>d.remaining),[1,1,0,0,1,0,0]);
  assert.equal(forecast[4].cards[0].schedule?.stage,2);
  assert.equal(a.schedule,undefined);
  const revised=updateCards(assignDaily([a],today),a,"later",today,true);
  const week=weeklyPlan(revised,today);
  assert.deepEqual(week.map(d=>d.remaining),[0,1,1,0,0,1,0]);
  assert.equal(week[0].done,1);
  assert.equal(week[1].cards[0].schedule?.stage,0);
});

test("Giữ nguyên phiên dở, ưu tiên nội dung chưa xong, lỗi mới được xếp ngày tiếp theo",()=>{
  const initial=assignDaily([card("a"),card("b")],today);
  const solved=updateCards(initial,initial[0],"remember",today,true);
  const rows=updateCards(solved,card("c",{reviews:[-99,-98]}),"miss",today);
  const session=dailySession(rows,today);
  const week=weeklyPlan(rows,today);
  assert.deepEqual(week[0].cards,session.picks.map(p=>p.card));
  assert.deepEqual(week[0].topics,["b","a"]);
  assert.equal(week[0].done,session.completed);
  assert.equal(week[0].remaining,session.pending.length);
  assert.equal(week[1].topics[0],"c");
  assert.equal(weeklyPlan(rows,102)[0].topics[0],"c");
});

test("Xen kẽ chuyên đề yếu, không lặp bài giữa luyện Python và thi, không sửa sổ",()=>{
  const href="/luyen-python/?bai=find&tu-viet=1";
  const rows=[card("find",{source:"python",href}),
    card("hsg-find",{source:"hsg",href,reviews:[-98,-99],topic:"  Tìm kiếm  "}),
    ...Array.from({length:9},(_,i)=>card("task-"+i,{topic:"Đồ thị",schedule:{stage:1,last:99,due:100}}))];
  const original=structuredClone(rows);
  const week=weeklyPlan(rows,today);
  assert.equal(week[0].topics[0],"Tìm kiếm");
  assert.equal(week[0].cards.length,5);
  for(const d of week) {
    assert(d.cards.length<=5);
    assert.equal(new Set(d.topics).size,d.topics.length);
    assert(d.cards.filter(c=>c.href===href).length<=1);
    assert(d.cards.every(c=>!c.schedule || c.schedule.due<=d.day));
  }
  assert.equal(focusTopic(card("id",{title:" ",topic:" "})), "id");
  assert.deepEqual(rows,original);
  assert.deepEqual(weeklyPlan(rows,today),week);
});
