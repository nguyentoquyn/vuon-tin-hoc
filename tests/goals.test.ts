import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import curriculum from "../src/data/curriculum.json" with { type: "json" };
import goals from "../src/data/goals.json" with { type: "json" };

test("Mỗi mục tiêu có mã liên kết và tên riêng", () => {
  assert.ok(goals.length > 0);
  for (const field of ["id", "title"] as const) {
    assert.equal(
      new Set(goals.map((goal) => goal[field].trim())).size,
      goals.length,
    );
  }
});

// A shared lesson first belongs to its introductory topic, even if reused later.
const firstTopic = new Map<string, string>();
for (const topic of curriculum)
  for (const slug of topic.lessons) {
    if (!firstTopic.has(slug)) firstTopic.set(slug, topic.id);
  }

for (const goal of goals) {
  test(`Lộ trình ${goal.id} có bài thật và đúng thứ tự tiên quyết`, () => {
    assert.match(goal.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(goal.title.trim() && goal.description.trim());
    const steps = goal.lessons;
    assert.ok(steps.length >= 2);
    assert.equal(new Set(steps).size, steps.length);
    for (const slug of steps) {
      assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(
        existsSync(
          new URL("../src/content/lessons/" + slug + ".md", import.meta.url),
        ),
        slug,
      );
      assert.ok(firstTopic.has(slug), slug);
    }

    // A goal may start beyond introductory topics. When both topics occur,
    // their first distinct lessons must respect the curriculum dependency.
    for (const topic of curriculum) {
      for (const pre of topic.prerequisites) {
        const parent = curriculum.find((entry) => entry.id === pre);
        assert.ok(parent, pre);
        const a = steps.findIndex((slug) => firstTopic.get(slug) === parent.id);
        const b = steps.findIndex((slug) => firstTopic.get(slug) === topic.id);
        if (a >= 0 && b >= 0)
          assert.ok(a < b, steps[a] + " cần đứng trước " + steps[b]);
      }
    }
  });
}
