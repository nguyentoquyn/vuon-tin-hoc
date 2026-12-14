import assert from "node:assert/strict";
import test from "node:test";
import {pickDaily} from "../src/lib/dailyPicker.ts";
import type {Card} from "../src/lib/recallDeck.ts";

const task=(slug:string,props:Partial<Card>={}):Card=>({
  slug,title:slug,question:"Giải "+slug,answer:"Đáp án",...props
});
const day=100;
const tomorrow={stage:1,last:100,due:101};
const due={stage:1,last:99,due:100};

test("Chỉ lấy câu đến hạn, kể cả thẻ cũ chưa có lịch",()=>{
  const early=task("early",{reviews:[-97,-98],schedule:tomorrow});
  const legacy=task("legacy");
  assert.deepEqual(pickDaily([early],day),[]);
  assert.deepEqual(pickDaily([early,legacy],day).map(i=>i.card),[legacy]);
  assert.equal(pickDaily([early],day+1).length,1);
});

test("Ưu tiên ngày chưa nhớ trong tuần và câu quá hạn, bỏ ngày cũ, trùng và tương lai",()=>{
  const cards=[
    task("stale",{reviews:[-92,-93,-101,99]}),
    task("late",{schedule:{...due,last:96,due:97}}),
    task("often",{reviews:[-94,-95,-95,-93,-101]})
  ];
  const batch=pickDaily(cards,day);
  assert.deepEqual(batch.map(r=>r.card.slug),["often","late","stale"]);
  assert.match(batch[0].reason,/2 ngày/);
  assert.match(batch[1].reason,/3 ngày/);
});

test("Nhận diện chuyên đề yếu qua nhiều bài, không đưa thẻ chưa tới lịch vào phiên",()=>{
  const cards=[task("x"),task("a",{topic:"Đồ thị",schedule:due}),
    task("b",{topic:"Đồ thị",reviews:[-98],schedule:tomorrow}),
    task("c",{topic:"Đồ thị",reviews:[-99],schedule:tomorrow})];
  const batch=pickDaily(cards,day);
  assert.deepEqual(batch.map(r=>r.card.slug),["a","x"]);
  assert.match(batch[0].reason,/Đồ thị/);
});

test("Tối đa năm câu, xen kẽ nguồn và chủ đề, không sửa sổ khi chọn",()=>{
  const cards=Array.from({length:9},(_,i)=>task("a"+i,{topic:"Xâu"}));
  cards.push(task("b"),task("c",{source:"game",href:"/game/"}));
  const before=structuredClone(cards);
  const batch=pickDaily(cards,day);
  assert.equal(batch.length,5);
  assert.deepEqual(batch.slice(0,3).map(r=>r.card.slug),["a0","c","b"]);
  assert.deepEqual(pickDaily(cards,day),batch);
  assert.deepEqual(cards,before);
});

test("Một bài Python xuất hiện một lần dù sai ở hai nguồn, giữ các câu khác nhau trong một bài đọc",()=>{
  const href="/luyen-python/?bai=find&tu-viet=1";
  const cards=[task("find",{source:"python",href}),task("hsg-find",{source:"hsg",href,reviews:[-99]}),
    task("a"),task("a",{question:"Câu tiếp theo"})];
  const batch=pickDaily(cards,day);
  assert.equal(batch.length,3);
  assert.equal(batch[0].card.slug,"hsg-find");
  assert.equal(batch.filter(r=>r.card.slug==="a").length,2);
});
