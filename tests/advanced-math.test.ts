import assert from "node:assert/strict";
import test from "node:test";
import { mathLabs } from "../src/lib/advanced-math.ts";

const bySlug = new Map(mathLabs.map((lab) => [lab.slug, lab]));
const output = (slug: string, input: string) =>
  bySlug.get(slug)!.run(input).at(-1)!.output;

test("floor sum khớp phép cộng trực tiếp trên các mẫu nhỏ", () => {
  for (const n of [0, 1, 7, 16]) {
    for (const m of [1, 2, 5, 11]) {
      for (const a of [0, 3, 14, 25]) {
        for (const b of [0, 4, 17]) {
          const total = Array.from({ length: n }, (_, i) =>
            Math.floor((a * i + b) / m),
          ).reduce((sum, term) => sum + term, 0);
          assert.equal(
            output("icpc-floor-sum-bang-euclid", `${n} ${m} ${a} ${b}`),
            `Tổng = ${total}`,
          );
        }
      }
    }
  }
});

test("hệ đồng dư phân biệt modulo không nguyên tố cùng nhau và hệ vô nghiệm", () => {
  const slug = "giai-he-dong-du-bang-so-du-trung-hoa";
  assert.equal(output(slug, "1 4 3 6"), "x ≡ 9 (mod 12)");
  assert.equal(output(slug, "-1 4 3 4"), "x ≡ 3 (mod 4)");
  assert.equal(output(slug, "0 4 1 2"), "Hệ vô nghiệm");
});

test("Nim misère xử lý thế toàn đống đơn, chỉ một đống lớn và nhiều đống lớn", () => {
  const slug = "icpc-nim-misere-truong-hop-cuoi";
  assert.match(output(slug, "1 1 1")!, /Thế thua/);
  assert.match(output(slug, "1 1")!, /lấy 1 viên/);
  assert.match(output(slug, "1 5 1")!, /lấy 4 viên từ đống 2/);
  assert.match(output(slug, "1 5")!, /lấy 5 viên từ đống 2/);
  assert.match(output(slug, "2 3")!, /lấy 1 viên từ đống 2/);
});

test("bao lồi bỏ điểm trùng và các điểm thẳng hàng nằm giữa", () => {
  const frames = bySlug.get("bao-loi-monotone-chain")!.run("0 0 1 1 2 2 1 1");
  assert.equal(frames.at(-1)!.output, "Bao lồi: (0,0) → (2,2)");
  assert.equal(frames.at(-1)!.graph!.nodes.length, 3);
  assert.deepEqual(frames.at(-1)!.graph!.edges, [{ from: 0, to: 2 }]);
});

test("giao đoạn thẳng xử lý đầu mút chung và đoạn suy biến", () => {
  const slug = "icpc-giao-doan-thang-toa-do-nguyen";
  assert.equal(output(slug, "0 0 2 0 2 0 4 0"), "Hai đoạn giao nhau");
  assert.equal(output(slug, "0 0 2 0 1 0 1 0"), "Hai đoạn giao nhau");
  assert.equal(output(slug, "0 0 0 0 1 0 1 0"), "Hai đoạn không giao nhau");
});
