import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { advancedBySlug, advancedLabs } from "../src/lib/advanced.ts";
import { SIMULATION_SLUGS } from "../src/lib/activity.ts";
import { recallSimulations } from "../src/lib/recallSimulations.ts";

test("slug mô phỏng nâng cao duy nhất và không trùng với phòng thực hành cũ", () => {
  assert.equal(advancedBySlug.size, advancedLabs.length);
  for (const slug of SIMULATION_SLUGS) assert(!advancedBySlug.has(slug));
});

for (const lab of advancedLabs) {
  test(`${lab.title} có các ví dụ hợp lệ và dữ liệu hiển thị nhất quán`, () => {
    assert.match(lab.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.deepEqual(recallSimulations[lab.title], [`/mo-phong/${lab.slug}/`, lab.title]);
    assert(lab.examples.length >= 3);
    assert.equal(
      new Set(lab.examples.map((example) => example.label)).size,
      lab.examples.length,
    );
    assert(
      lab.lesson && existsSync(`src/content/lessons/${lab.lesson}.md`),
      lab.lesson ?? "Thiếu bài học",
    );
    assert(
      lab.cheatsheet && existsSync(`src/content/sheets/${lab.cheatsheet}.md`),
      lab.cheatsheet ?? "Thiếu cheatsheet",
    );

    for (const example of lab.examples) {
      const frames = lab.run(example.input);
      assert(frames.length >= 2, example.label);
      assert(frames.at(-1)?.output !== undefined, example.label);
      assert.doesNotMatch(frames.at(-1)!.output!, /\b(?:NaN|undefined)\b/, example.label);
      for (const step of frames) {
        assert(
          Number.isInteger(step.line) &&
            step.line >= 0 &&
            step.line < lab.code.length,
          step.title,
        );
        for (const index of [...(step.active ?? []), ...(step.done ?? [])]) {
          assert(index >= 0 && index < (step.values?.length ?? 0), step.title);
        }
        if (!step.graph) continue;
        const { nodes, edges } = step.graph;
        assert(
          nodes.every(({ x, y }) => Number.isFinite(x) && Number.isFinite(y)),
        );
        assert(edges.every(({ from, to }) => nodes[from] && nodes[to]));
      }
    }
  });
}
