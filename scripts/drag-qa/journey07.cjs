const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const server = require("./static08.cjs")();

async function discover(page, origin) {
  await page.goto(origin);
  await page.locator(".welcome-tip [data-help]").click();
  await page.locator("#vt-guide button").click();
  await page.locator(".welcome-tip [data-dismiss]").click();
  await page.locator(".theme-toggle").click();
  await page.reload();
  await page.locator('html[data-theme="light"]').waitFor();
  assert(await page.locator(".welcome-tip").isHidden());
  await page.locator(".theme-toggle").click();
  await page.locator(".quick-launch").click();
  const search = page.locator('#quick-search input');
  await search.fill("tim kiem tuan tu va tim kiem nhi phan");
  await page.locator("#quick-search .quick-foot a").click();
  await page.waitForURL("**/thu-vien/?*");
  const lesson = 'a[href="/bai-hoc/tim-kiem/"]';
  const card = page.locator(".catalog-card").filter({has:page.locator(lesson)});
  await page.waitForSelector("#catalog-options select:enabled",{state:"attached"});
  await card.locator(".catalog-bookmark").click();
  await card.locator('[aria-pressed="true"]').waitFor();
  await page.reload();
  await card.locator('[aria-pressed="true"]').waitFor();
  await card.locator(lesson).click();
  await page.waitForURL(origin + "/bai-hoc/tim-kiem/");
  await page.locator('[data-action="sheet"][href="/cheatsheet/tim-kiem/"]').first().click();
  await page.waitForURL(origin + "/cheatsheet/tim-kiem/");
  await page.locator("main #print").waitFor();
  await page.locator("main " + lesson).first().click();
  await page.waitForURL(origin + "/bai-hoc/tim-kiem/");
}

async function main() {
  const staging = process.argv[2] === "--staging";
  const { siteOrigin } = await import("../site-origin.mjs");
  if (!staging) await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  const origin = staging ? siteOrigin(process.argv[3] || process.env.STAGING_URL) : "http://127.0.0.1:" + server.address().port;
  assert(origin, "Cần địa chỉ HTTPS của bản staging");
  const stages = process.argv.slice(staging ? 4 : 2);
  const sequence = ["discover","lesson","play","offline","return"];
  assert(stages.every(name => sequence.includes(name)), "Tên chặng kiểm thử không hợp lệ");
  const browser = await chromium.launch({ channel:"chrome", headless:true });
  const results = [];
  try {
    for (const width of [360,820,1440]) {
      const context = await browser.newContext({
        viewport:{width,height:width===820 ? 1100 : 850}, hasTouch:width<1000,
        isMobile:width<1000, locale:"vi-VN"
      });
      const page = await context.newPage();
      const errors = [];
      context.on("weberror", e => errors.push(e.error().message));
      page.setDefaultTimeout(staging ? 45000 : 15000);
      for (const name of sequence) {
        if (stages.length && !stages.includes(name)) continue;
        const run = name === "discover" ? discover : require("./"+name+"07.cjs");
        const start = Date.now();
        try {
          await run(page,origin);
          assert.deepEqual(errors, []);
          results.push({width,name,ms:Date.now()-start});
          console.log(width,name,"PASS");
        } catch (e) {
          console.error(width,name,page.url(),errors);
          await page.screenshot({path:".astro/failed07-"+width+".png",timeout:3000}).catch(()=>{});
          throw e;
        }
      }
      await context.close();
    }
  } finally {
    fs.writeFileSync(staging ? ".astro/staging09.json" : ".astro/journey07.json",JSON.stringify(results,null,2));
    await browser.close();
  }
}
main().catch(e => { console.error(e); process.exitCode=1; }).finally(()=>server.close());
