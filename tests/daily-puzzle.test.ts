import test from "node:test";
import assert from "node:assert/strict";
import {dailyPuzzles, localDay} from "../src/lib/dailyPuzzle.ts";

test("Bíp đổi đề theo ngày địa phương và chấp nhận mọi cặp đồng hạng", () => {
  const today = localDay(new Date(2026,11,14,23,59));
  assert.equal(localDay(new Date(2026,11,15)),today+1);
  let ties = 0;
  for (let day = today; day < today+366; day++) {
    const [first,second,last] = dailyPuzzles(day);
    assert.equal(first.values[first.answers[0]],Math.min(...first.values));
    assert.notEqual(first.answers[0],0);
    const target = Number(second.prompt.match(/\d+/)?.[0]);
    assert(second.values.includes(target));
    assert.equal(second.answers[0],target < second.values[3] ? 1 : 5);
    const sums = last.values.slice(1).map((v,i) => v + last.values[i]);
    assert.deepEqual(last.answers,sums.flatMap((s,i) => s===Math.max(...sums) ? [i] : []));
    if(last.answers.length>1) ties++;
    assert.notDeepEqual(first.values,dailyPuzzles(day+1)[0].values);
  }
  assert(ties>0);
});
