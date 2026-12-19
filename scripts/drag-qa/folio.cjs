const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const server = require("./static08.cjs")();

server.listen(0, "127.0.0.1", async () => {
  const browser = await chromium.launch({channel:"chrome"});
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    for (const width of [320, 768, 1366]) {
      const page = await browser.newPage({viewport:{width,height:900}, reducedMotion:"reduce"});
      page.setDefaultTimeout(10000);
      const errors = [];
      page.on("pageerror",e=>errors.push(e.message));
      const fit = async () => assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1), page.url());
      await page.goto(base + "/thu-vien/?kind=bai-hoc");
      if (width===320) await page.locator(".theme-toggle").first().click();
      const related = page.locator('.catalog-companions a[href^="/cheatsheet/"]').first();
      await related.waitFor();
      const target = await related.getAttribute("href");
      await fit();
      await related.click();
      await page.waitForURL(base+target);
      await page.goBack();
      await related.waitFor();
      assert.equal(await related.getAttribute("href"),target);
      await page.goto(base+"/cheatsheet/a6-g10-xau-chuan-hoa-va-tim-kiem/");
      const entries=page.locator(".sheet-entry");
      await entries.first().waitFor();
      assert.equal(await entries.count(),12);
      await entries.first().fill("So sánh hai chuỗi");
      const answer="A  B\nA B";
      await entries.last().fill(answer);
      await fit();
      const input=page.locator(".sheet-find input");
      await input.fill("ket qua");
      const hit=page.locator(".sheet-hit[aria-current]").first();
      await hit.waitFor();
      await input.press("Enter");
      await input.press("Escape");
      assert.equal(await entries.last().inputValue(),answer);
      await page.emulateMedia({media:"print"});
      assert.equal(await entries.last().isVisible(),false);
      const printed=page.locator(".sheet-answer").last();
      assert(await printed.isVisible());
      assert.equal(await printed.textContent(),answer);
      assert.deepEqual(errors,[]);
      console.log(width,"library links, worksheet, search and print PASS");
      await page.context().close();
    }
  } finally { await browser.close(); server.close(); }
});
