import assert from "node:assert/strict";
import test from "node:test";
import { dpExtraLabs } from "../src/lib/advanced-dp-extra.ts";

function result(slug: string, input: string) {
  return dpExtraLabs
    .find((lab) => lab.slug === slug)!
    .run(input)
    .at(-1)?.output;
}

test("so khớp wildcard giữ đúng điều kiện cho tiền tố rỗng", () => {
  const slug = "hsg11-dp-khop-chuoi-voi-ky-tu-tuy-chon";
  assert.equal(result(slug, "|*"), "Khớp mẫu");
  assert.equal(result(slug, "|?"), "Không khớp mẫu");
  assert.equal(result(slug, "abc|"), "Không khớp mẫu");
  assert.equal(result(slug, "abc|**?*"), "Khớp mẫu");
});

test("DP theo hạng mục không được dùng lại xu sau khi hết số lượng", () => {
  const slug = "doi-tien-it-xu-nhat-so-luong-huu-han";
  assert.equal(result(slug, "6|3 1;1 2"), "Không thể đổi");
  assert.equal(result(slug, "6|3 2;1 2"), "2 đồng xu");
  assert.equal(result(slug, "0|3 1"), "0 đồng xu");
});

test("Fenwick tìm hạng cả khi giữa các phần tử có tần suất bằng 0", () => {
  const slug = "icpc-fenwick-tim-theo-tan-suat";
  const frequencies = [1, 0, 3, 0, 1, 2];
  const expanded = frequencies.flatMap((c, i) => Array(c).fill(i + 1));
  assert.deepEqual(
    expanded.map((_, i) => result(slug, `${i + 1}|${frequencies.join(" ")}`)),
    expanded.map((i) => `Chỉ số: ${i}`),
  );
});

test("Aho DP khớp vét cạn với mẫu cấm lồng nhau và mẫu trùng hậu tố", () => {
  const slug = "icpc-aho-dp-tranh-mau-cam";
  for (const forbidden of [
    ["01", "001"],
    ["0", "101"],
    ["010", "11"],
  ]) {
    for (let n = 1; n <= 7; n++) {
      let count = 0;
      for (let mask = 0; mask < 2 ** n; mask++) {
        const word = mask.toString(2).padStart(n, "0");
        if (forbidden.every((pattern) => !word.includes(pattern))) count++;
      }
      assert.equal(
        result(slug, `${n}|${forbidden.join(" ")}`),
        `${count} chuỗi hợp lệ`,
      );
    }
  }
});

test("DP biên của bảng hai hàng khớp truy hồi domino cơ bản", () => {
  for (let n = 1; n <= 9; n++) {
    assert.equal(
      result("icpc-dp-profile-lat-domino", `2 ${n}`),
      `${result("hsg11-dp-lat-bang-hai-hang-domino", String(n))} cách lát`,
    );
  }
});
