const fs = require("node:fs"),
  assert = require("node:assert/strict");
const read = (n) =>
  JSON.parse(fs.readFileSync(".astro/" + n + ".json", "utf8"));
const phases = ["drag", "drop", "feedback"];
const id = (r) => r.id + "-" + r.level;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const fps = (a) => (1000 * a.length) / sum(a);
function stats(rows) {
  const out = {};
  for (const phase of phases) {
    const gaps = rows.flatMap((r) => r[phase]);
    const rates = rows.map((r) => fps(r[phase])).sort((a, b) => a - b);
    out[phase] = {
      mean: +(sum(rates) / rates.length).toFixed(2),
      min: +rates[0].toFixed(1),
      below50: rates.filter((x) => x < 50).length,
      slow: gaps.filter((v) => v > 33.5).length,
      max: Math.max(...gaps),
    };
  }
  return out;
}
const base = read("arena-base"),
  all = read("arena-final");
const valid = all.filter((r) => !r.error);
console.log(valid.length, all.length, stats(valid));
console.log(
  all.filter((r) => r.error || phases.some((k) => fps(r[k]) < 50)).map(id),
);
if (process.argv[2] === "export") {
  const before = new Map(base.map((r) => [id(r), r]));
  assert.equal(new Set(valid.map(id)).size, 338);
  assert.equal(new Set(valid.map((r) => r.id)).size, 83);
  const matched = valid.filter((r) => before.has(id(r)));
  assert.equal(matched.length, 22);
  console.log("before", stats(base), "after", stats(matched));
  const header = [
    "machine",
    "level",
    ...phases.flatMap((k) =>
      ["fps", "intervals", "over_33_5ms", "max_ms", "before_fps"].map(
        (s) => k + "_" + s,
      ),
    ),
  ];
  const table = valid.map((r) => [
    r.id,
    r.level,
    ...phases.flatMap((k) => {
      const a = r[k],
        b = before.get(id(r));
      return [
        fps(a).toFixed(1),
        a.length,
        a.filter((x) => x > 33.5).length,
        Math.max(...a),
        b ? fps(b[k]).toFixed(1) : "",
      ];
    }),
  ]);
  fs.writeFileSync(
    "docs/arena-fps.csv",
    [header, ...table].map((row) => row.join(",")).join("\n") + "\n",
  );
}
