const assert = require("node:assert/strict");

module.exports = async function (page, origin) {
  await page.goto(origin + "/bai-hoc/tim-kiem/");
  assert.match(await page.locator("h1").innerText(), /Tìm kiếm tuần tự/);
  const snippet = page.locator(".prose pre").filter({hasText:"def tim_tuan_tu"}).first();
  await snippet.scrollIntoViewIfNeeded();
  const lab = snippet.locator("xpath=following-sibling::*[@data-python-example][1]");
  await lab.locator(".python-try-example").click();
  const editor = lab.locator(".trace-editor");
  const code = await editor.inputValue();
  assert.match(code, /def tim_tuan_tu/);
  await editor.fill(code + "\nprint(tim_tuan_tu([3, 7, 12, 19, 25, 34, 46, 58], 25))");
  await lab.locator(".python-key-run").click();
  const seek = lab.locator(".python-seek input:enabled");
  await seek.waitFor({timeout:45000});
  await seek.press("End");
  assert.equal(await lab.locator(".python-status").innerText(), "Đã chạy xong");
  assert.equal((await lab.locator(".trace-output pre").innerText()).trim(), "4");
  await lab.locator(".trace-restore").click();
  assert.equal(await editor.inputValue(), code);

  const review = page.locator("#lesson-review");
  await review.getByRole("button", {name:/Thử sức/}).click();
  const firstQuestion = await review.locator("strong").textContent();
  const recall = () => page.evaluate(question => JSON.parse(localStorage.getItem("vt-recall-1") || "[]")
    .find(c => c.slug === "tim-kiem" && c.question === question)?.schedule, firstQuestion);
  const answers = [/Xét 0, 1, 2/, /Xét chỉ số 5/, /Xét 3 có giá trị/, /Không\. Các giá trị/];
  for (const [i, answer] of answers.entries()) {
    // Deliberately miss the first question, then revisit it after the round.
    await review.getByRole("button",{name:i === 0 ? answers[1] : answer}).click();
    assert.match(await review.getByRole("status").innerText(), i === 0 ? /Lời giải/ : /Ghép đúng/);
    await review.locator(".stop-actions .go").click();
  }
  assert.match(await review.locator("strong").innerText(), /3\/4/);
  const missed = await recall();
  assert.equal(missed.stage, 0);
  assert.equal(missed.due, missed.last);
  assert.equal(await page.locator("[data-later]").getAttribute("aria-pressed"), "true");
  await review.getByRole("button", {name:/Ôn lại 1 câu/}).click();
  await review.getByRole("button", {name:answers[0]}).click();
  await review.getByRole("button", {name:/Xem kết quả/}).click();
  assert.match(await review.locator("strong").innerText(), /Đã nắm cả 1 câu/);
  await page.reload();
  const scheduled = await recall();
  assert.equal(scheduled.stage, 1);
  assert.equal(scheduled.due, scheduled.last + 1);
  await page.locator('[data-done][aria-pressed="true"]').waitFor({state:"attached"});
  assert.match(await page.locator("[data-status]").innerText(), /đã hoàn thành bài này/);
};
