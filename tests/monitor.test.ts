import test from "node:test";
import assert from "node:assert/strict";
import {
  puzzles,
  runCards,
  matchesScreen,
  elapsedLabel,
} from "../src/lib/monitor.ts";
test("mọi đề có lời giải bằng đúng các thẻ đã cho", () => {
  for (const { cards, target } of puzzles) {
    const order = target.map((line) => cards.indexOf(line));
    assert.ok(order.every((i) => i >= 0));
    assert.equal(new Set(order).size, order.length);
    assert.ok(matchesScreen(runCards(cards, order), target));
    assert.equal(matchesScreen(target.slice(1), target), false);
    assert.equal(matchesScreen([...target, ""], target), false);
    assert.equal(matchesScreen([...target].reverse(), target), false);
  }
});
test("đồng hồ và khoảng trắng ở đầu dòng", () => {
  assert.equal(elapsedLabel(61), "01:01");
  assert.equal(matchesScreen(["___"], [" ___"]), false);
});
