const assert = require("node:assert/strict");

module.exports = async function offline(page, origin) {
  const context = page.context();
  const path = "/bai-hoc/tim-kiem/";
  const saved = page.locator('.offline-copy[data-saved]');
  const offline = page.locator('.network[data-state="offline"]');
  await page.goto(origin + path);
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout: 30000});
  await page.getByRole("button", {name: "Lưu ngoại tuyến", exact: true}).click();
  await saved.waitFor({timeout: 35000});
  await saved.getByRole("link", {name: "Xem bản lưu"}).click();
  const pack = page.locator('article[data-pack="python"]');
  await pack.getByRole("button", {name: /Tải gói Python/}).click();
  await pack.getByRole("link", {name: "Mở Python"}).waitFor({timeout: 60000});
  try {
    await context.setOffline(true);
    await offline.waitFor();
    const shelf = await page.reload();
    assert(shelf.ok() && shelf.fromServiceWorker(), "Kho phải mở được khi mất mạng");
    await page.getByLabel("Lọc trang lẻ").selectOption({label: "Đã lưu"});
    await page.getByLabel("Tìm trang lẻ").fill("tim kiem");
    const [response] = await Promise.all([
      page.waitForResponse(r => r.url() === origin + path && r.request().isNavigationRequest()),
      page.locator('#shelf-list a[href="' + path + '"]').click(),
    ]);
    assert(response.ok() && response.fromServiceWorker());
    await saved.waitFor();
    await offline.waitFor();
    assert.match(await page.locator("h1").innerText(), /Tìm kiếm tuần tự/);
    await page.locator('.prose pre[data-language="python"]').filter({hasText: "def tim_tuan_tu"}).first().scrollIntoViewIfNeeded();
    await page.locator('.python-try-example').first().click();
    const lab = page.locator(".python-trace").first();
    await lab.locator(".trace-editor").fill("print(6 * 7)");
    await lab.getByRole("button", {name:/Chạy tự động/}).click();
    await lab.locator(".trace-output pre").filter({hasText: /^42\s*$/}).waitFor({timeout:30000});
    await page.locator('.j-practice[href="/luyen-python/?bai=find"]').click();
    await page.getByRole("heading",{name:"Truy tìm tín hiệu"}).waitFor();
    const judge = page.locator(".judge button");
    await judge.click();
    await page.locator(".judge p").filter({hasText:"Đã qua 1/4"}).waitFor({timeout:30000});
    const editor = page.locator(".trace-editor");
    await editor.fill((await editor.inputValue()).replace("pos = i","pos = i\n        break"));
    await judge.click();
    await page.locator(".judge p").filter({hasText:"Chính xác!"}).waitFor({timeout:30000});
    await page.goto(origin + path);
  } finally {
    await context.setOffline(false);
  }
  await page.locator('.network[data-state="online"]').waitFor();
  await page.reload();
  await saved.waitFor();
  assert(await page.evaluate(() => navigator.onLine));
  console.log("PASS Lưu bài, tải Python, lọc kho và chạy mã ngoại tuyến, kết nối lại");
};
