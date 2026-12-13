const fs = require("node:fs");
const assert = require("node:assert/strict");
const read = (name) =>
  JSON.parse(fs.readFileSync(".astro/" + name + ".json", "utf8"));
const cases = new Map();
for (const [file, kind, count] of [
  ["tray43", "tray", 603],
  ["line43", "cable", 396],
  ["arena-paths", "path", 30],
]) {
  const rows = read(file);
  assert.equal(rows.length, count, file);
  const seen = new Set();
  for (const r of rows) {
    const key = [r.id, r.level, r.width].join(",");
    assert(!seen.has(key), "duplicate " + key);
    seen.add(key);
    assert(!r.error, key + " " + r.error);
    if (kind === "path") assert(r.correct && r.cancel && r.undo && r.fast, key);
    else assert(r.path?.length === 4, key);
    if (kind === "cable") assert(r.tip?.length === 2, key);
    const prior = cases.get(key);
    if (prior) assert(r.id === "luoi" && prior === "tray", key);
    cases.set(key, prior ? prior + "+" + kind : kind);
  }
}
assert.equal(cases.size, 1014);
const levels = new Set(
  [...cases.keys()].map((k) => k.split(",").slice(0, 2).join(",")),
);
assert.equal(levels.size, 338);
assert.equal(new Set([...levels].map((k) => k.split(",")[0])).size, 83);
const table = ["machine,level,phone_360x800,tablet_820x1100,desktop_1440x960"];
for (const k of [...levels].sort()) {
  const result = [360, 820, 1440].map((w) => cases.get(k + "," + w));
  assert(result.every(Boolean), k);
  table.push([k, ...result.map((v) => "PASS " + v)].join(","));
}
fs.writeFileSync("docs/arena-drag.csv", table.join("\n") + "\n");
console.log("83 machines, 338 levels, 1014 unique passes");
