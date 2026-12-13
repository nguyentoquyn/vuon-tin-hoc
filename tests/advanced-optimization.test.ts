import assert from "node:assert/strict";
import test from "node:test";
import { optimizationLabs } from "../src/lib/advanced-optimization.ts";

function outcome(slug: string, input: string) {
  const lab = optimizationLabs.find((item) => item.slug === slug);
  assert(lab, slug);
  return lab.run(input).at(-1)?.output;
}

test("Booth, Kasai, Z và Manacher khớp vét cạn trên mọi chuỗi nhị phân độ dài tối đa 7", () => {
  for (let n = 1; n <= 7; n++) {
    for (let mask = 0; mask < 2 ** n; mask++) {
      const s = mask
        .toString(2)
        .padStart(n, "0")
        .replaceAll("0", "a")
        .replaceAll("1", "b");
      const rotations = Array.from({ length: n }, (_, i) =>
        (s + s).slice(i, i + n),
      ).sort();
      assert.equal(
        outcome("icpc-booth-xoay-tu-dien", s)?.split(" · ")[1],
        rotations[0],
        s,
      );

      const fragments = new Set<string>();
      const z = [0];
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j <= n; j++) fragments.add(s.slice(i, j));
        if (i > 0) {
          let k = 0;
          while (i + k < n && s[k] === s[i + k]) k++;
          z.push(k);
        }
      }
      assert.equal(
        outcome("icpc-lcp-kasai-dem-chuoi-con", s),
        "Số chuỗi con phân biệt: " + fragments.size,
        s,
      );
      assert.equal(
        outcome("icpc-z-array-doi-chieu-tien-to", s),
        z.join(", "),
        s,
      );
      const longest = Math.max(
        ...[...fragments]
          .filter((t) => t === [...t].reverse().join(""))
          .map((t) => t.length),
      );
      assert(
        outcome("icpc-manacher-ban-kinh-doi-xung", s)?.endsWith(
          " · " + longest + " ký tự",
        ),
        s,
      );
    }
  }
});

test("Ba lô giới hạn bằng deque khớp DP duyệt số lượng, kể cả giới hạn 0", () => {
  const weights = [2, 3, 4],
    values = [3, 8, 7];
  for (let capacity = 0; capacity <= 16; capacity++) {
    for (let bound = 0; bound <= 5; bound++) {
      const limits = [bound, 2, 4];
      let expected = 0;
      for (let a = 0; a <= limits[0]; a++)
        for (let b = 0; b <= limits[1]; b++)
          for (let c = 0; c <= limits[2]; c++) {
            if (a * weights[0] + b * weights[1] + c * weights[2] <= capacity) {
              expected = Math.max(
                expected,
                a * values[0] + b * values[1] + c * values[2],
              );
            }
          }
      const input = [
        capacity,
        weights.join(" "),
        values.join(" "),
        limits.join(" "),
      ].join("; ");
      assert.equal(
        outcome("icpc-dp-balo-gioi-han-bang-deque", input),
        "Giá trị lớn nhất: " + expected,
        input,
      );
    }
  }
});

test("Knuth khớp DP gộp đá duyệt mọi điểm chia, kể cả khối lượng 0", () => {
  for (let seed = 0; seed <= 32; seed++) {
    const a = Array.from(
      { length: 7 },
      (_, i) => ((seed + 1) * (i + 3) ** 2) % 9,
    );
    const dp = a.map(() => a.map(() => 0));
    for (let len = 2; len <= a.length; len++)
      for (let l = 0; l + len <= a.length; l++) {
        const r = l + len - 1;
        let best = Infinity;
        for (let k = l; k < r; k++)
          best = Math.min(best, dp[l][k] + dp[k + 1][r]);
        dp[l][r] = best + a.slice(l, r + 1).reduce((sum, x) => sum + x, 0);
      }
    assert.equal(
      outcome("icpc-dp-knuth-gop-da", a.join(" ")),
      "Chi phí tối thiểu: " + dp[0][a.length - 1],
    );
  }
});

test("Wavelet và disjoint sparse table đúng trên mọi đoạn của một dãy có số âm và giá trị trùng", () => {
  const a = [4, -2, 1, 4, -3, 0, 4, 1, 7];
  const input = a.join(" ");
  for (let l = 0; l < a.length; l++)
    for (let r = l; r < a.length; r++) {
      const segment = a.slice(l, r + 1);
      assert.equal(
        outcome("icpc-sparse-table-phan-doan-roi", input + "; " + l + " " + r),
        "Tổng đoạn: " + segment.reduce((sum, x) => sum + x, 0),
      );
      segment.sort((x, y) => x - y);
      segment.forEach((x, i) =>
        assert.equal(
          outcome(
            "icpc-wavelet-tree-phan-tu-thu-k",
            input + "; " + l + " " + r + " " + (i + 1),
          ),
          "Phần tử thứ " + (i + 1) + ": " + x,
        ),
      );
    }
});

test("Hai ngăn xếp gộp theo thứ tự hàng đợi sau khi đã chuyển ngăn và chèn thêm", () => {
  assert.equal(
    outcome("icpc-queue-gop-bang-hai-ngan", "+ ab; + c; + d; -; + ef; ?; -; ?"),
    "Kết quả gộp: cdef, def",
  );
});
