// Build only the selected exercise's cases. Keep large strings out of the HTML
// and offline pack, and never derive expected answers from the student's code.
type Pair = [string, string];
type Generator = () => Pair[];
const seq = (n: number, f: (i: number) => number) =>
  Array.from({ length: n }, (_, i) => f(i));
const pair = (input: string, result: number | string | bigint): Pair => [
  input,
  String(result),
];
const binom = (n: number, k: number) => {
  let value = 1n;
  for (let i = 1; i <= k; i++) value = (value * BigInt(n - i + 1)) / BigInt(i);
  return value;
};

// Construct sorted inputs with a known multiplicity of two at each even
// value. Query both an exact value and the midpoint of the following gap.
function sortedCases(id: number): Pair[] {
  const a = seq(id === 52 ? 4096 : 8192, (i) => 2 * Math.floor(i / 2) - 2048);
  const end = a[a.length - 1];
  return [1000, 1001].map((k) => {
    const input = a.join(" ") + "\n" + k;
    const answer = (v: number | string) => pair(input, v);
    switch (id) {
      case 40:
      case 45:
      case 51:
        return answer(k % 2 ? "NO" : "YES");
      case 41: {
        // For each left index, count eligible right indices by rank.
        let count = 0;
        a.forEach((x, i) => {
          const limit = 2 * (1 + Math.floor((k - x + 2048) / 2));
          count += Math.max(0, Math.min(limit, a.length) - i - 1);
        });
        return answer(count);
      }
      case 42:
        return answer(
          k % 2
            ? 0
            : a.filter((x) => k - x >= -2048 && k - x <= end).length / 2,
        );
      case 43: {
        // Within equal pairs, then between groups d steps apart.
        let count = a.length / 2;
        for (let d = 1; d <= Math.floor(k / 2); d++)
          count += 4 * (a.length / 2 - d);
        return answer(count);
      }
      case 44:
        return answer(2 * (1 + Math.floor(k / 2)));
      case 47:
        return answer(k % 2);
      case 48:
        return answer(a.findIndex((v) => v >= k));
      case 49:
      case 53:
        return answer(k - (k % 2));
      case 50:
        return answer(k % 2 ? 0 : 2);
      case 52:
        return answer([...a, k].sort((x, y) => x - y).join(" "));
      default:
        throw Error("Unknown sorted case");
    }
  });
}

function windowCases(id: number): Pair[] {
  return [17, 31].map((k) => {
    const a = seq(4096, (i) => (i * i + 13 * i + Math.floor(i / 19)) % 5);
    const input = a.join(" ") + "\n" + k;
    const windows = seq(a.length - k + 1, (i) => {
      const w = a.slice(i, i + k);
      if (id === 57) return new Set(w).size;
      if (id === 58) return Math.max(...w);
      return w.reduce((s, x) => s + x, 0);
    });
    if (id === 54) return pair(input, Math.max(...windows));
    if (id === 55) return pair(input, windows.indexOf(Math.min(...windows)));
    if (id === 56) return pair(input, windows.filter((x) => x >= 2 * k).length);
    return pair(input, windows.join(" "));
  });
}

const cases: Record<string, Generator> = {
  "alg-019": () => [
    pair("abc".repeat(3000), 8997),
    pair("a".repeat(8192) + "z", 0),
  ],
  "alg-020": () => [
    pair("a".repeat(997).concat("b").repeat(8), 998),
    pair("abc".repeat(2000) + "d", 6001),
  ],
  "alg-021": () => [
    pair(
      "abc".repeat(1024),
      seq(3072, (i) => (i && i % 3 === 0 ? 3072 - i : 0)).join(" "),
    ),
    pair("z" + "a".repeat(4095), Array(4096).fill(0).join(" ")),
  ],
  "alg-022": () => [
    pair("aba".repeat(10000) + "\nabaaba", 9999),
    pair("a".repeat(32768) + "\n" + "a".repeat(128), 32641),
  ],
  "alg-023": () => [
    pair("abc".repeat(10000) + "\n" + "ac".repeat(10000), "YES"),
    pair("abc".repeat(10000) + "\n" + "ca".repeat(10000), "NO"),
  ],
  "alg-036": () => {
    const rank = seq(4096, (i) => (i * 113) % 251);
    return [pair(rank.map((x) => x * 13 - 1000).join(" "), rank.join(" "))];
  },
  "alg-037": () => [pair("7 -7 ".repeat(5000).trim(), -490000)],
  "alg-038": () => [pair("10 -7 3 ".repeat(4096).trim(), 4096 * 17)],
  "alg-039": () => [
    pair("1000000 -1000000 ".repeat(3500).trim(), 3500 ** 2 * 2000000),
  ],
  "alg-046": () => {
    // Odd terms exclude zero sums. Negating every term pairs each
    // negative-sum triple with a positive-sum one.
    const n = 512,
      total = (n * (n - 1) * (n - 2)) / 6;
    return [
      pair(seq(n, (i) => 2 * i - n + 1).join(" ") + "\n0", total / 2),
      pair(Array(n).fill(1).join(" ") + "\n3", total),
    ];
  },
  "alg-059": () => [pair("0 1 ".repeat(8192).trim() + "\n4000", 8001)],
  "alg-060": () => [pair("0 1 ".repeat(8192).trim() + "\n4000", 7999)],
  "alg-061": () => [
    pair("0 1 2 3 4 ".repeat(3000).trim() + "\n4", 15000 * 4 - 6),
  ],
  "alg-065": () => [pair("4 -7 ".repeat(5000).trim() + "\n2 9999", -4999 * 11)],
  "alg-066": () => [
    pair(Array(8192).fill(-1).join(" ") + "\n2 8192", "-1" + " 0".repeat(8191)),
  ],
  "alg-067": () => [
    pair(Array(16385).fill(1).join(" "), 8192),
    pair(Array(16384).fill(1).join(" "), -1),
  ],
  "alg-068": () => [
    pair("1 -1 ".repeat(12000).trim(), 12000 ** 2),
    pair(Array(30000).fill(0).join(" "), (30000 * 30001) / 2),
  ],
  "alg-069": () => [
    pair(Array(30000).fill(1).join(" "), 30000),
    pair(Array(21002).fill(-1).join(" "), 21000),
  ],
  "alg-070": () => [
    pair("5 -2 ".repeat(12000).trim(), 36002),
    pair("-10 -3 -5 ".repeat(5000).trim(), -3),
  ],

  // Exact combinatorial calculations. BigInt avoids loss of precision for
  // answers with hundreds of digits and Python's integer conversion limit.
  "math-binomial": () => [pair("1200 600", binom(1200, 600) * 2n ** 600n)],
  "math-paths": () => [pair("700 600", binom(1300, 600))],
  "math-block": () => [
    pair("600 600 300 300", binom(1200, 600) - binom(600, 300) ** 2n),
  ],
  "math-boxes": () => [pair("700 300", binom(999, 299))],
  "math-gaps": () => [pair("1500 500", binom(1001, 500)), pair("1500 751", 0)],
  "math-circle": () => {
    let n = 1n;
    for (let i = 2n; i <= 599n; i++) n *= i;
    return [pair("600", n)];
  },
  "math-letters": () => [
    pair("400 300 200", binom(900, 400) * binom(500, 200)),
  ],
  "math-catalan": () => [pair("900", binom(1800, 900) - binom(1800, 899))],
  "math-necklace": () => [pair("59 10", (10n ** 59n + 580n) / 59n)],
  "math-power-two": () => [
    pair(String(2n ** 2048n), 1),
    pair(String(2n ** 2048n + 1n), 0),
  ],
};

for (let i = 40; i <= 53; i++)
  if (i !== 46) cases["alg-0" + i] = () => sortedCases(i);
for (let i = 54; i <= 58; i++) cases["alg-0" + i] = () => windowCases(i);

// Fixed boundary cases where the statement caps n, plus exact large-number
// cases selected for cancellation, ties and multiple solutions.
const boundary: Record<string, Pair[]> = {
  distinct: [
    ["10000", "2"],
    ["9240", "5"],
  ],
  squarefree: [
    ["1000", "10"],
    ["997", "997"],
  ],
  sieve: [
    ["60", "17"],
    ["58", "16"],
  ],
  zeros: [["1000000000000", "249999999997"]],
  "choose-p": [
    ["1099511627776 1 2", "40"],
    ["1099511627775 500000000 2", "0"],
  ],
  union: [["1000000000000 4 8", "250000000000"]],
  "gcd-powers": [["50 25", "33554431"]],
  power: [
    ["2 1000000006 1000000007", "1"],
    ["-2 1000000007 1000000007", "1000000005"],
  ],
  last: [
    ["1000000003 999999999", "8"],
    ["1000000000 1000000000", "6"],
  ],
  inverse: [
    ["2 1000000007", "500000004"],
    ["4 1000000000", "-1"],
  ],
  linear: [
    ["6 12 1000000002", "2"],
    ["6 11 1000000002", "-1"],
  ],
  crt: [["1000000006 1000000007 1000000008 1000000009", "1000000016000000062"]],
  root: [
    ["1000000006 1000000007", "-1"],
    ["100000000 1000000007", "10000"],
  ],
  phi: [
    ["1000", "400"],
    ["997", "996"],
  ],
  mobius: [
    ["1000", "0"],
    ["997", "-1"],
    ["210", "1"],
  ],
  "range-prime": [["85 100", "2"]],
  pascal: [["12", "1 12 66 220 495 792 924 792 495 220 66 12 1"]],
  derange: [["30", "97581073836835777732377428235481"]],
  stirling: [["10 5", "42525"]],
  cycles: [["10 5", "269325"]],
  surjection: [
    ["20 20", "2432902008176640000"],
    ["20 2", "1048574"],
  ],
  lucas: [
    ["1000000000 1 97", "34"],
    ["536870911 268435456 2", "1"],
  ],
  signed: [
    ["18446744073709551615 64", "-1"],
    ["9223372036854775808 64", "-9223372036854775808"],
  ],
  rotate: [["9223372036854775809 64 1", "3"]],
  ones: [["1152921504606846975", "60"]],
  nim: [["1099511627776 1099511627776 1099511627776", "3"]],
  misere: [["1099511627776 1099511627777 1", "0"]],
  basis: [["1099511627776 1099511627777 2 4", "1099511627783"]],
  "xor-count": [["255 255 0 0", "1020"]],
  turn: [["1000000000 999999999 999999999 999999998", "-1"]],
  "on-segment": [["1000000000 -1000000000 999999999 -999999999", "1"]],
  triangle: [
    ["-1000000000 0 1000000000 0 0 1000000000", "2000000000000000000"],
  ],
  lattice: [["-1000000000 0 1000000000 0", "2000000001"]],
  pick: [["1000000000 0 0 1000000000", "499999998500000001"]],
  cross: [["-1000000000 0 1000000000 0 0 -1000000000 0 1000000000", "1"]],
  rect: [
    [
      "0 0 1000000000 1000000000 1 1 999999999 999999999",
      "1000000000000000000",
    ],
  ],
  projection: [["1000000000 1000000000 1000000000 999999999", "1"]],
};
for (const [key, tests] of Object.entries(boundary))
  cases["math-" + key] = () => tests.map(([x, y]) => [x, y]);

export const numericIds: string[] = Object.keys(cases);
export function largeNumeric(id: string): Pair[] {
  return Object.hasOwn(cases, id) ? cases[id]() : [];
}
