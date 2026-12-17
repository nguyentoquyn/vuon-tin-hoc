import test from "node:test";
import assert from "node:assert/strict";
import {recallBatch,type Card} from "../src/lib/recallDeck.ts";
import {scheduleAfter} from "../src/lib/recallSchedule.ts";

test("Phiên ngắn giữ ca quá hạn nhất từ nhiều nguồn và tách thẻ cá nhân",()=>{
  const base={title:"Dãy",slug:"day",question:"Tìm gì?",answer:"Phần tử"};
  const rows:Card[]=[base,{...base,origin:"pin-1"},
    {...base,source:"python",href:"/luyen-python/?bai=find",schedule:{stage:2,last:10,due:13}},
    {...base,source:"hsg",href:"/luyen-python/?tu-viet=1&bai=find"}];
  const selected=recallBatch(rows,"",90,false,true);
  assert.equal(selected.length,3);
  assert.equal(selected[0],rows[2]);
  assert.deepEqual(recallBatch(rows,"hsg",90,false,true),[rows[3]]);
  assert.equal(rows[2].schedule?.stage,2);
  assert.deepEqual(scheduleAfter(rows[2].schedule,"remember",90),{stage:3,last:90,due:97});
});
