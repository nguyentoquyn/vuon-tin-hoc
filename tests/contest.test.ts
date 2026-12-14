import test from "node:test";
import assert from "node:assert/strict";
import { contestUrl, scoreChallenge, scoreKey } from "../src/lib/game/contest.ts";
import { newProfile } from "../src/lib/game/progress.ts";
import { parseProfile } from "../src/lib/game/storage.ts";
import { contestCard } from "../src/lib/game/recall.ts";
import { decodeCards } from "../src/lib/recallDeck.ts";

test("Contest stars survive export and never replace a higher result", () => {
  const day = new Date(2026, 11, 13);
  const first = scoreChallenge(newProfile(), "cay-doan", 0, 3, day);
  assert.equal(scoreChallenge(first, "cay-doan", 0, 1, day), first);
  const next = scoreChallenge(first, "cay-doan", 1, 2, day);
  const restored = parseProfile(JSON.stringify(next))!;
  assert.deepEqual(restored, next);
  assert.equal(restored.arcade[scoreKey("cay-doan", 0)], 3);
  assert.equal(restored.arcade[scoreKey("cay-doan", 1)], 2);
  assert.equal(restored.days["2026-12-13"], true);
  assert.equal(contestUrl("cay-doan", 1), "/game/arcade/?khu=thi&may=cay-doan&man=2");
});

test("Every contest board accepts its witness and rejects an empty selection", async () => {
  const { createServer } = await import("vite");
  const server = await createServer({
    configFile: false,
    appType: "custom",
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const load = async (module: string) => server.ssrLoadModule("/src/components/contest/" + module + ".tsx");
    const { cabinets, groups } = await load("Cover");
    const { games:machines } = await server.ssrLoadModule("/src/components/contest/games.ts");
    const { advancedLabs } = await server.ssrLoadModule("/src/lib/advanced.ts");
    const covered = new Set<string>();
    assert.ok(cabinets.length >= 83);
    assert.equal(Object.keys(machines).length, cabinets.length);
    const recallIds = new Set<string>();
    for (const [id,group,name] of cabinets) {
      const { levels,lesson,sheet,simulation } = machines[id];
      assert.ok(groups[group] && /^[a-z0-9-]+$/.test(id),id);
      assert.ok(!covered.has(lesson),lesson);
      covered.add(lesson);
      if (group>=3) {
        const lab = advancedLabs.find((lab:{slug:string})=>lab.slug===simulation);
        assert.equal(lab?.lesson,lesson,id);
        assert.equal(lab?.cheatsheet,sheet,id);
      }
      assert.ok(levels.length >= 4, id);
      for (const [index, level] of levels.entries()) {
        const card = contestCard(id,index,name,level);
        assert.equal(card.href,contestUrl(id,index));
        assert.deepEqual(decodeCards(JSON.stringify([card])),[card]);
        assert(!recallIds.has(card.slug));
        recallIds.add(card.slug);
        assert(!card.answer.includes("undefined"));
        if (group>=7) {
          assert.ok(level.hint.trim() && level.explain.trim() && level.prompt.trim(),id);
          assert.equal(level.check([999]).correct,false,id);
        }
        assert.equal(level.check(level.solution).correct, true, level.title);
        assert.equal(level.check([]).correct, false, level.title);
      }
    }
    // Accept alternative witnesses, including different valid traversal orders.
    const accepts = (id:string,moves:number[]) => machines[id].levels[0].check(moves).correct;
    assert.ok(accepts("bao-loi",[2,1,0]));
    assert.ok(!accepts("bao-loi",[0,1,3,2]));
    assert.ok(accepts("gray",[2,3,1]));
    assert.ok(!accepts("gray",[3,2,1]));
    assert.ok(accepts("bezout",[-2,3]));
    assert.ok(accepts("phan-tich",[7,3,2]));
    assert.ok(!accepts("phan-tich",[42]));
    assert.ok(accepts("phi",[7,5,3,1]));
    assert.ok(!accepts("phi",[1,1,3,5]));
    assert.ok(!accepts("catalan",[-1,1,1,-1]));
    const tied = machines.deque.levels[2];
    assert.ok(tied.check([1,1,3,5]).correct);
    assert.ok(tied.check([1,3,3,5]).correct);
    assert.ok(!tied.check([1,1,1,5]).correct);
    assert.ok(accepts("sparse",[...machines.sparse.levels[0].solution].reverse()));
    assert.ok(accepts("rollback",[1,0]));
    assert.ok(!accepts("rollback",[0,1,2,3]));
    assert.ok(accepts("fenwick",[6,4]));
    assert.ok(!accepts("fenwick",[6,5,4]));
  } finally {
    await server.close();
  }
});
