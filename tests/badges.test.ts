import assert from "node:assert/strict";
import test from "node:test";
import topics from "../src/data/badgeTopics.json" with { type: "json" };
import { badgeState } from "../src/lib/badges.ts";

test("Huy hiệu theo đúng mốc 1, 3, 6 bài đã hiểu kể cả khi học ngược thứ tự", () => {
  const slugs = topics.flatMap(topic => topic.lessons);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const [index, topic] of topics.entries()) {
    assert.equal(topic.lessons.length, 6);
    const learned = new Set<string>();
    for (const [count,level] of [0,1,1,2,2,2,3].entries()) {
      const state = badgeState(index, id => learned.has(id));
      assert.equal(state.level, level);
      assert.equal(state.count, count);
      if (count < 6) learned.add(topic.lessons[5-count]);
    }
    learned.delete(topic.lessons[0]);
    assert.equal(badgeState(index, id => learned.has(id)).rank, "Bạc");
  }
});
