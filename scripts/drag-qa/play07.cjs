const assert = require("node:assert/strict");

module.exports = async function play(page, origin) {
  const el = (s) => page.locator(s);
  const touch = await page.evaluate(() => navigator.maxTouchPoints > 0);
  const choose = async (locator) => touch ? locator.tap() : locator.click();
  await page.goto(origin + "/mo-phong/tim-kiem/");
  await page.waitForFunction(() => !document.querySelector("astro-island[ssr][client=load]"));
  const cell = el('[data-search-cell="2"]');
  if (touch) {
    await choose(cell.getByRole("button", { name: "Tìm 12" }));
  } else {
    const target = el(".vt-target");
    await target.evaluate((n) => n.scrollIntoView({ block: "center", behavior: "instant" }));
    const box = await cell.boundingBox();
    await target.hover();
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 12 });
    await page.mouse.up();
  }
  await el(".vt-target").filter({ hasText: /Đích 12/ }).waitFor();
  await choose(el(".vt-more summary"));
  await el(".vt-more select").selectOption("4");
  await choose(el('[aria-label="Bước tiếp"]'));
  await page.waitForFunction(() => document.querySelector(".vt-track input")?.value === "1");
  await choose(el(".vt-more summary"));
  await choose(el(".vt-play"));
  await el('[data-search-cell="2"][data-hit=true]').waitFor({ timeout: 12000 });
  await el(".lab-row").filter({ hasText: "Đã xét 3 ô" }).waitFor();
  await choose(el(".vt-more summary"));
  await choose(el('[aria-label="Về đầu"]'));
  await el(".lab-row").filter({ hasText: "Đã xét 0 ô" }).waitFor();

  await choose(el('nav a[href="/game/"]:visible'));
  await choose(el(".contest-door"));
  await choose(el('.ct-machine[href*="may=balo&"]'));
  const cargo = el(".vo-cargo button");
  if (touch) await choose(cargo.nth(0));
  else {
    const tray = el(".ct-move-tray");
    await tray.evaluate(n => n.scrollIntoView({block:"center",behavior:"instant"}));
    await cargo.first().hover();
    const box = await tray.boundingBox();
    await page.mouse.down();
    await page.mouse.move(box.x+box.width/2,box.y+box.height/2,{steps:10});
    await el(".ct-move[data-ready] .ct-move-tray[data-landing]").waitFor();
    await page.mouse.up();
    assert.equal(await el(".ct-move[data-carry]").count(),0);
  }
  await choose(cargo.nth(2));
  await el(".vo-panel[data-over=true]").waitFor();
  await choose(el(".ct-go"));
  await el(".ct-verdict").filter({ hasText: "quá tải" }).waitFor();
  const gameCard = () => page.evaluate(() => JSON.parse(localStorage.getItem("vt-recall-1") || "[]")
    .find(c => c.source === "game" && c.href === "/game/arcade/?khu=thi&may=balo&man=1"));
  assert.match((await gameCard()).answer,/13 điểm/);
  await choose(cargo.nth(2));
  await choose(cargo.nth(1));
  assert.match(await el(".vo-readout").innerText(), /13 điểm/);
  await choose(el(".ct-go"));
  await el(".ct-verdict[data-right=true]").waitFor();
  assert.equal((await gameCard()).schedule.stage,1);
  const record = el('a[aria-label="Màn 1, Chuyến bay đầu, 2 sao"]');
  await record.waitFor();
  await choose(el("a.ct-go"));
  await el('a[aria-current=page][aria-label^="Màn 2,"]').waitFor();
  await page.reload();
  await record.waitFor();
  console.log("Tìm kiếm 12, Tàu hàng, sửa đáp án và lưu sao PASS");
};

