// Run after npm run build with node scripts/drag-qa/study.cjs.
const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const { chromium } = require("playwright-core");
const server = require("./static08.cjs")();

async function verify(browser, origin, width) {
  const context = await browser.newContext({
    viewport: {width, height: width === 820 ? 1100 : 850},
    isMobile: width < 900, hasTouch: width < 900,
    acceptDownloads: true, locale: "vi-VN", timezoneId: "Asia/Ho_Chi_Minh",
  });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("dialog", dialog => dialog.accept());
    page.setDefaultTimeout(15000);
    await page.goto(origin + "/");
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout:30000});
    await page.evaluate(() => {
      localStorage.setItem("vt-python-passed", JSON.stringify(["square"]));
      localStorage.setItem("vt-python-draft:square:fix", "print(123)");
      localStorage.setItem("vt-path:lesson:tim-kiem","done");
      localStorage.setItem("vt-path:schedule:tim-kiem",JSON.stringify({stage:1,due:21000}));
      localStorage.setItem("vt-reading-pins-v1",JSON.stringify([{path:"/bai-hoc/tim-kiem/",title:"Tìm kiếm",section:"vi-du",label:"Ví dụ",note:"Ghi chú riêng"}]));
      localStorage.setItem("vt-recall-1",JSON.stringify([{title:"Tìm kiếm",slug:"tim-kiem",origin:"vi-du",question:"Điều kiện?",answer:"Dãy đã sắp xếp",reviews:[-20700]}]));
      localStorage.setItem("vt-garden-water","20699,20700");
      localStorage.setItem("tin-hoc-bookmarks",'["/bai-hoc/tim-kiem/"]');
      localStorage.setItem("unrelated-data", "never-export-this");
    });
    await context.setOffline(true);
    const response = await page.goto(origin + "/goc-hoc-tap/");
    assert(response.ok() && response.fromServiceWorker());
    assert.equal(await page.evaluate(() => navigator.onLine), false);
    const downloadButton = page.locator("#backup-export");
    await downloadButton.evaluate(el => {
      const panel = el.closest("details");
      if (panel) panel.open = true;
    });
    const [download] = await Promise.all([
      page.waitForEvent("download"), downloadButton.click(),
    ]);
    const buffer = await readFile(await download.path());
    assert(buffer.includes("square"));
    assert(!buffer.includes("never-export-this"));
    const state=()=>page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith("vt-")||k==="tin-hoc-bookmarks")));
    const saved=await state();
    await page.evaluate(() => {
      for(const k of Object.keys(localStorage))if(k.startsWith("vt-")||k==="tin-hoc-bookmarks")localStorage.removeItem(k);
      localStorage.setItem("vt-python-passed", JSON.stringify(["teams"]));
    });
    await page.locator("#backup-file").setInputFiles({
      name:"invalid.json",mimeType:"application/json",buffer:Buffer.from(buffer.toString().replace("square","teams"))
    });
    await page.waitForFunction(()=>document.querySelector("#backup-message").textContent.includes("không"));
    assert(await page.locator("#backup-restore").isDisabled());
    assert.equal((await state())["vt-python-passed"],'["teams"]');
    const valid={name:"vuon-tin.json",mimeType:"application/json",buffer};
    await page.locator("#backup-file").setInputFiles(valid);
    await page.locator("#backup-info strong").waitFor();
    assert.match(await page.locator("#backup-info strong").textContent(),/vuon-tin\.json/);
    await page.locator("#backup-cancel").click();
    assert.equal(await page.locator("#backup-info").textContent(),"");
    assert(await page.locator("#backup-restore").isDisabled());
    assert.equal((await state())["vt-python-passed"],'["teams"]');
    await page.locator("#backup-file").setInputFiles({
      name:"vuon-tin.json", mimeType:"application/json", buffer,
    });
    await page.locator("#backup-restore").click();
    await page.waitForFunction(() => JSON.parse(localStorage.getItem("vt-python-passed") || "[]").includes("square"));
    await page.reload();
    for(const [k,v] of Object.entries(saved))assert.equal((await state())[k],v,k);
    assert.deepEqual(await page.evaluate(() => JSON.parse(localStorage.getItem("vt-python-passed"))), ["square"]);
    assert.equal(await page.evaluate(() => localStorage.getItem("unrelated-data")), "never-export-this");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    console.log(width, "PASS mở Góc học tập ngoại tuyến, sao lưu và khôi phục tiến độ");
  } finally { await context.close(); }
}

async function run() {
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const origin = "http://127.0.0.1:" + server.address().port;
    for (const width of [360,820,1440]) await verify(browser, origin, width);
  } finally { await browser.close(); }
}
run().catch(error => {console.error(error); process.exitCode=1;}).finally(() => server.close());
