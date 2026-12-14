const assert = require("node:assert/strict");

module.exports = async function revisit(page, origin) {
  // Advance only the browser's calendar. Do not change stored learning data.
  await page.clock.setFixedTime(new Date(Date.now() + 86400000));
  await page.goto(origin + "/");
  const garden = page.locator("#vuon-cay");
  await garden.waitFor();
  const water = garden.locator(".actions button");
  assert(await water.isHidden());
  await garden.locator('a[href="#bip-do-ban"]').click();
  const tiles = page.locator("#bip-do-ban .tiles button");
  const values = (await tiles.allTextContents()).map(Number);
  await tiles.nth(values.indexOf(Math.min(...values))).click();
  await page.locator('#bip-do-ban a[href="#vuon-cay"]').click();
  await water.click();
  await page.reload();
  await garden.locator("[data-wet]").waitFor();
  assert(await water.isHidden());
  const due = page.locator('.j-home, [data-now]').filter({hasText:/Ôn một bài/});
  await due.waitFor();
  await due.click();
  await page.waitForURL(origin + "/bai-hoc/tim-kiem/");
  const board = page.locator("#play-board");
  await page.locator('[data-launch="simulation"]').first().click();
  await board.locator('iframe[src*="/mo-phong/"]').waitFor();
  await page.frameLocator("#play-board iframe").locator(".vt-play").waitFor();
  await page.locator(".practice-bridge [data-switch]").click();
  await board.locator('iframe[src*="/game/"]').waitFor();
  await page.locator(".practice-bridge [data-recall]").click();
  await board.waitFor({state:"hidden"});
  assert(await page.locator("#lesson-review").isVisible());
};
