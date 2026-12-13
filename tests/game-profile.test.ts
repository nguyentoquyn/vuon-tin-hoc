import assert from "node:assert/strict";
import test from "node:test";
import { gameStore, PROFILE_KEY } from "../src/lib/game/profileStore.ts";
import { newProfile } from "../src/lib/game/progress.ts";

function mockSave() {
  const data = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  };
  Object.defineProperty(globalThis, "window", { configurable: true, value: { localStorage } });
  return data;
}

test.afterEach(() => { Reflect.deleteProperty(globalThis, "window"); });

test("Game opens an empty profile synchronously and reuses its own trusted writes", async () => {
  mockSave();
  const store = gameStore();
  assert.deepEqual(store.read(), { profile: newProfile(), status: "local" });
  const saved = await store.commit(profile => ({ ...profile, band: "thpt" }));
  assert.equal(store.read(), saved);
});

test("Game validates the latest save if another tab writes while the validator loads", async () => {
  const data = mockSave();
  const store = gameStore();
  data.set(PROFILE_KEY, JSON.stringify(newProfile()));
  const pending = store.read();
  assert.ok(pending instanceof Promise);
  const update = store.commit(profile => ({ ...profile, sound: true }));
  data.set(PROFILE_KEY, JSON.stringify({ ...newProfile(), band: "thcs" }));
  assert.equal((await pending).profile.band, "thcs");
  await update;
  assert.deepEqual(JSON.parse(data.get(PROFILE_KEY)!), { ...newProfile(), band: "thcs", sound: true });
});

test("Game keeps malformed saves untouched when committing before validation completes", async () => {
  const data = mockSave();
  data.set(PROFILE_KEY, "{");
  const store = gameStore();
  const updated = await store.commit(profile => ({ ...profile, sound: true }));
  assert.equal(updated.status, "invalid");
  assert.equal(data.get(PROFILE_KEY), "{");
});

test("A restored game store reads changes from another tab and respects a later reset", async () => {
  const data = mockSave();
  const store = gameStore();
  await store.commit(profile => ({ ...profile, sound: true }));
  const other = gameStore();
  await other.commit(profile => ({ ...profile, band: "thcs" }));
  assert.deepEqual((await store.read()).profile, { ...newProfile(), sound: true, band: "thcs" });
  data.delete(PROFILE_KEY);
  assert.deepEqual((await store.read()).profile, newProfile());
});
