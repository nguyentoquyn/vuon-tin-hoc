type Test = [string, string];
type Answer = string | number | bigint;
type Generator = (alternate: boolean) => Test;

const list = <T>(length: number, item: (i: number) => T) =>
  Array.from({ length }, (_, i) => item(i));
const test = (input: string | number, output: Answer): Test => [
  String(input),
  String(output),
];
const line = (values: number[], output: Answer) =>
  test(values.join(" "), output);
const edges = (n: number, rows: string[], output: Answer) =>
  test([n + " " + rows.length, ...rows].join("\n"), output);
const path = (n: number) => list(n - 1, (i) => i + " " + (i + 1));
const repeat = (n: number, x: number) => list(n, () => x);

function choose(n: number, k: number) {
  let result = 1n;
  for (let i = 1; i <= k; i++)
    result = (result * BigInt(n - i + 1)) / BigInt(i);
  return result;
}

// Triangles on disjoint triples, with one optional bridge between neighbours.
function triangles(n: number, linked: boolean) {
  return list(n, (i) => {
    const a = 3 * i;
    const rows = [a + " " + (a + 1), a + 1 + " " + (a + 2), a + 2 + " " + a];
    if (linked && i) rows.push(a - 1 + " " + a);
    return rows;
  }).flat();
}

// At the n=20 limit. All non-neighbour shortcuts cost more than a full path.
// Visit edges backwards to test relaxation over several passes.
function weighted(alternate: boolean, result: number) {
  const rows: string[] = [];
  for (let u = 19; u >= 0; u--)
    for (let v = 0; v < 20; v++) {
      if (u === v || (alternate && u < 10 && v >= 10)) continue;
      const w = v === u + 1 ? 2 : v === u - 1 ? 3 : 100;
      rows.push([u, v, w].join(" "));
    }
  return edges(20, rows, alternate ? -1 : result);
}

// Counting ordered payments independently by multinomial coefficients.
function sequences(n: number) {
  let count = 0n;
  for (let f = 0; f * 5 <= n; f++)
    for (let t = 0; t * 3 <= n - 5 * f; t++) {
      const d = (n - 5 * f - 3 * t) / 2;
      if (Number.isInteger(d)) count += choose(d + t + f, f) * choose(d + t, t);
    }
  return count;
}

const generators: Record<string, Generator> = {
  "algo-trios": (v) => edges(3000, triangles(1000, v), 1000),
  "algo-outer": (v) => {
    const leaves = v ? 731 : 1;
    return edges(
      3000,
      [...path(2000), ...list(leaves, (i) => "1999 " + (2000 + i))],
      leaves,
    );
  },
  "algo-paths": (v) => {
    // Each diamond doubles the shortest path count. The alternate target is isolated.
    const n = 400;
    const diamonds = list(n, (i) => {
      const a = i * 3;
      return [
        a + " " + (a + 1),
        a + " " + (a + 2),
        a + 1 + " " + (a + 3),
        a + 2 + " " + (a + 3),
      ];
    }).flat();
    return edges(3 * n + (v ? 2 : 1), diamonds, v ? 0 : 2n ** BigInt(n));
  },
  "algo-partners": (v) =>
    edges(3000, triangles(1000, v), v ? 0 : (9 * 1000 * 999) / 2),
  "algo-cycles": (v) =>
    edges(3000, v ? path(3000) : triangles(1000, true), v ? 0 : 1000),
  "algo-bicolor": (v) =>
    edges(
      3000,
      [...path(2997), "2997 2998", "2998 2999", ...(v ? ["2999 2997"] : [])],
      v ? "NO" : "YES",
    ),
  "algo-bridge": (v) => edges(240, triangles(80, v), v ? 79 : 0),
  "algo-cut": (v) => edges(240, triangles(80, v), v ? 158 : 0),
  "algo-tasks": (v) =>
    edges(3200, [...path(3200), v ? "3199 3197" : "2 3199"], v ? "NO" : "YES"),
  "algo-term": (v) =>
    edges(3200, [...path(3000), v ? "2999 2996" : "2 2999"], v ? -1 : 3000),
  "algo-scc": (v) => edges(75, [...path(75), v ? "74 1" : "53 0"], v ? 1 : 54),
  "algo-ham": (v) => {
    // Complete digraph on 8 vertices, optionally followed by a one-way tail.
    const rows = list(8, (i) =>
      list(8, (j) => (j === i ? "" : i + " " + j)).filter(Boolean),
    ).flat();
    if (v) rows.push("7 8", "8 9");
    return edges(v ? 10 : 8, rows, v ? 720 : 5040);
  },
  "algo-bellman": (v) => weighted(v, 38),
  "algo-dijkstra": (v) => weighted(v, 38),
  "algo-minimax": (v) => weighted(v, 2),
  "algo-roundtrip": (v) => weighted(v, 95),

  "algo-runs": (v) => {
    const n = v ? 1200 : 501;
    // Place k ones in distinct gaps among n-k zeroes.
    let count = 0n;
    for (let k = 0; k * 2 <= n + 1; k++) count += choose(n - k + 1, k);
    return test(n, count);
  },
  "algo-catalan": (v) => {
    const n = v ? 350 : 190;
    return test(n, choose(n * 2, n) / BigInt(n + 1));
  },
  "algo-coinsets": (v) => {
    const n = v ? 30001 : 15000;
    let count = 0;
    for (let r = n; r >= 0; r -= 5) {
      // The number of threes must have the same parity as the remainder.
      count += Math.floor((Math.floor(r / 3) - (r % 2)) / 2) + 1;
    }
    return test(n, count);
  },
  "algo-coinseq": (v) => {
    const n = v ? 247 : 162;
    return test(n, sequences(n));
  },
  "algo-lissum": (v) =>
    v
      ? line(
          list(550, (i) => -1 - i),
          -1,
        )
      : line(
          list(600, (i) => 1 + Math.floor(i / 3)),
          (200 * 201) / 2,
        ),
  "algo-liscount": (v) =>
    v
      ? line(
          list(500, (i) => 500 - i),
          500,
        )
      : line(
          list(480, (i) => Math.floor(i / 4)),
          4n ** 120n,
        ),
  "algo-product": (v) =>
    v
      ? line([...repeat(8192, 0), -7, 3, -8, -2], 168)
      : line(repeat(1001, -2), 2n ** 1000n),
  "algo-circle": (v) =>
    v
      ? line(repeat(8192, -3), -3)
      : line([...repeat(3000, 2), -20000, ...repeat(2000, 3)], 12000),
  "algo-bag": (v) => line([...repeat(5000, 4), v ? 1 : 2], v ? 5 : 6),
  "algo-subset": (v) =>
    v
      ? line(repeat(4000, 2), choose(4000, 3))
      : line(repeat(4000, 1), choose(4000, 6)),
  "algo-balance": (v) => line(repeat(v ? 501 : 500, 7), v ? 7 : 0),
  "algo-lcs": (v) =>
    test(
      "ab".repeat(180) + "\n" + (v ? "ba" : "ac").repeat(180),
      v ? 359 : 180,
    ),
  "algo-substring": (v) =>
    test("ab".repeat(180) + "\n" + (v ? "ba" : "ac").repeat(180), v ? 359 : 1),
  "algo-edit": (v) =>
    test("ab".repeat(180) + "\n" + (v ? "ba" : "ac").repeat(180), v ? 2 : 180),
  "algo-embed": (v) =>
    test(
      "ab".repeat(360) + "\n" + "a".repeat(180) + (v ? "c" : ""),
      v ? 0 : choose(360, 180),
    ),
  "algo-insert": (v) =>
    v
      ? test("(".repeat(4096) + ")".repeat(4096), 0)
      : test(")".repeat(2000) + "()".repeat(3000) + "(".repeat(1024), 3024),
  "algo-longpar": (v) =>
    v
      ? test("(".repeat(4096) + ")".repeat(4096), 8192)
      : test("()".repeat(2000) + ")" + "()".repeat(3000) + "(", 6000),

  "algo-nearest": (v) =>
    v
      ? line(repeat(1200, 7), repeat(1200, -1).join(" "))
      : line(
          list(1200, (i) => -i),
          list(1200, (i) => i - 1).join(" "),
        ),
  "algo-warmer": (v) =>
    v
      ? line(repeat(1200, -9), repeat(1200, 0).join(" "))
      : line([...repeat(1199, -7), 1], list(1200, (i) => 1199 - i).join(" ")),
  "algo-hist": (v) =>
    v
      ? line(repeat(8000, 25), 200000)
      : line(
          list(8000, (i) => i + 1),
          4000 * 4001,
        ),
  "algo-rain": (v) =>
    v
      ? line(
          list(8000, (i) => i + 1),
          0,
        )
      : line([300, ...repeat(8000, 1), 250], 8000 * 249),
  "algo-round": (v) =>
    line([...repeat(2048, 3), 5, ...repeat(512, v ? 5 : 2)], v ? 2560 : 2048),
  "algo-windows": (v) => {
    const a = list(1100, (i) => (v ? -i : (i % 17) - 8));
    return line(
      a,
      list(a.length - 2, (i) => Math.max(...a.slice(i, i + 3))).join(" "),
    );
  },
  "algo-machines": (v) =>
    line(
      [...repeat(4096, 11), ...repeat(1024, 4), ...(v ? [1] : [])],
      2048 * 11 + 512 * 4 + Number(v),
    ),
  "algo-merge": (v) =>
    v
      ? line(repeat(2048, 7), 2048 * 7 * 11)
      : line(repeat(1024, 3), 1024 * 3 * 10),
  "algo-boats": (v) =>
    line([...repeat(4000, 8), ...repeat(3000, v ? 3 : 2)], v ? 5500 : 4000),
  "algo-reachcoin": (v) =>
    line([v ? 8001 : 8002, ...repeat(8000, 1)], v ? 16002 : 8001),
  "algo-prefix": (v) => {
    const a = list(1000, (i) => (v ? (i % 2 ? 7 : -7) : -1));
    return line(
      a,
      list(1000, (i) => (v ? (i % 2 ? 0 : -7) : -i - 1)).join(" "),
    );
  },
  "algo-inv": (v) =>
    v
      ? line([...repeat(8000, 2), ...repeat(8000, 1)], 64000000)
      : line(
          list(3000, (i) => -i),
          (3000 * 2999) / 2,
        ),
  "algo-profit": (v) =>
    v
      ? line([...repeat(6000, -2), ...repeat(6000, 5)], 6000 * 6000 * 7)
      : line(
          list(2000, (i) => i),
          choose(2001, 3),
        ),
  "algo-median": (v) =>
    v
      ? line(
          list(1200, (i) => (i % 2 ? 5 : -5)),
          repeat(1200, -5).join(" "),
        )
      : line(
          list(1200, (i) => i),
          list(1200, (i) => Math.floor(i / 2)).join(" "),
        ),
  "algo-segtree": (v) =>
    line([99999, ...repeat(8190, -12), v ? 3 : -1], v ? 3 : 0),
};

export const graphIds: string[] = Object.keys(generators);

export function largeGraph(id: string): Test[] {
  if (!Object.hasOwn(generators, id)) return [];
  const generate = generators[id];
  return [generate(false), generate(true)];
}
