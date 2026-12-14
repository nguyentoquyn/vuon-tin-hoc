import test from "node:test";
import assert from "node:assert/strict";
import { challengeCode, parseChallengeCode } from "../src/lib/friendChallenge.ts";
import { dailyPuzzles, localDay } from "../src/lib/dailyPuzzle.ts";

test("Mã phiên bản A giữ nguyên đề dù người nhận mở vào ngày khác", () => {
  assert.equal(challengeCode(20801), "AJ8-6HP");
  for (const day of [-461760, -1, 0, localDay(new Date()), 20801, 461760]) {
    const code = challengeCode(day);
    const received = parseChallengeCode(code);
    assert.equal(received, day);
    const snapshot = (seed: number) =>
      dailyPuzzles(seed).map(({ values, prompt, answers }) => ({ values, prompt, answers }));
    assert.deepEqual(snapshot(received), snapshot(day));
  }
});

test("Chấp nhận mã viết thường, nhập liền hoặc có khoảng trắng giữa hai nhóm", () => {
  for (const input of [" aj8-6hp ", "AJ86HP", "aj8 6HP"]) {
    assert.equal(parseChallengeCode(input), 20801);
  }
});

test("Từ chối phiên bản lạ, lỗi nhập, ký tự bị đảo và ngày không hợp lệ", () => {
  for (const input of ["", "BJ8-6HP", "AJ8-6HH", "AJ8-6PH", "AJ8--6HP", "AJ86HP!", "AI8-6HP"]) {
    assert.equal(parseChallengeCode(input), null);
  }
  for (const day of [NaN, 0.5, 461761, -461761]) {
    assert.throws(() => challengeCode(day), RangeError);
  }
});
