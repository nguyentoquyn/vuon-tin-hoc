import assert from "node:assert/strict";
import test from "node:test";
import { numericExtraLabs } from "../src/lib/advanced-numeric-extra.ts";

function result(slug: string, input: string) {
  const lab = numericExtraLabs.find((candidate) => candidate.slug === slug);
  assert(lab, slug);
  return lab.run(input).at(-1)?.output;
}

test("căn bậc hai modulo, kể cả p đồng dư 1 modulo 4", () => {
  for (const p of [3, 5, 7, 13, 17, 41, 97]) {
    for (let a = 0; a < p; a++) {
      const roots = Array.from({ length: p }, (_, x) => x).filter(
        (x) => (x * x) % p === a,
      );
      assert.equal(
        result("icpc-can-bac-hai-modulo-p", `${a} ${p}`),
        roots.length ? `Nghiệm: ${roots.join(", ")}` : "Không có nghiệm",
      );
    }
  }
});

test("chữ số khác 0 cuối giai thừa so với phép nhân chính xác", () => {
  let factorial = 1n;
  for (let n = 0; n <= 100; n++) {
    if (n > 0) factorial *= BigInt(n);
    const digit = String(factorial).replace(/0+$/, "").at(-1);
    assert.equal(
      result("icpc-dem-mu-trong-giai-thua-legendre", String(n)),
      `Chữ số: ${digit}`,
    );
  }
});

test("phản xạ đếm đúng số đường khi đích lệch và có ràng buộc độ cao", () => {
  for (let steps = 0; steps <= 8; steps++) {
    for (let ceiling = 1; ceiling <= 4; ceiling++) {
      let totals = new Map([[0, 1]]);
      for (let i = 0; i < steps; i++) {
        const next = new Map<number, number>();
        for (const [height, count] of totals) {
          for (const target of [height - 1, height + 1]) {
            if (target < ceiling)
              next.set(target, (next.get(target) ?? 0) + count);
          }
        }
        totals = next;
      }
      for (let end = -steps; end < ceiling; end++) {
        assert.equal(
          result(
            "icpc-catalan-dem-duong-khong-vuot",
            `${steps} ${end} ${ceiling}`,
          ),
          `Số đường: ${totals.get(end) ?? 0}`,
        );
      }
    }
  }
});

test("nội suy tại mốc trùng modulo và bên ngoài các mốc", () => {
  for (let x = -5; x <= 12; x++) {
    const expected = (((1 + x * x) % 7) + 7) % 7;
    assert.equal(
      result("icpc-lagrange-tai-moc-lien-tiep", `7 ${x} 1 2 5`),
      `P(x) ≡ ${expected} (mod 7)`,
    );
  }
});

test("tia ngang và tìm quạt lồi cho cùng kết quả kể cả trên biên", () => {
  const diamond = "0 -3 3 0 0 3 -3 0";
  for (let x = -4; x <= 4; x++) {
    for (let y = -4; y <= 4; y++) {
      const d = Math.abs(x) + Math.abs(y);
      const state = d < 3 ? "bên trong" : d === 3 ? "trên biên" : "bên ngoài";
      for (const slug of [
        "icpc-diem-trong-da-giac-ban-tia",
        "icpc-diem-trong-da-giac-loi-nhi-phan",
      ])
        assert.equal(result(slug, `${x} ${y} ${diamond}`), `Điểm ${state}`);
    }
  }
});
