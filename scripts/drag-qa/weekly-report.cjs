// Run after npm run build with node scripts/drag-qa/weekly-report.cjs.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const host = require("./static08.cjs");

async function verify(browser, origin, width) {
  const context = await browser.newContext({
    viewport: {width, height: width === 820 ? 1100 : 850},
    isMobile: width < 1000, hasTouch: width < 1000,
    locale: "vi-VN", timezoneId: "Asia/Ho_Chi_Minh",
  });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(12000);
    // Sunday just before midnight in Viet Nam. The last closed week is 7–13 Dec.
    await page.clock.setFixedTime(new Date("2026-12-20T23:58:00+07:00"));
    await page.goto(origin + "/");
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout:30000});
    const monday = Date.UTC(2026,11,7) / 86400000;
    const seed = JSON.stringify([
      {slug:"duyet-do-thi-bfs-dfs", title:"Duyệt đồ thị", topic:"Đồ thị",
        question:"BFS dùng cấu trúc nào?", answer:"Hàng đợi",
        reviews:[monday-7, monday-4, -monday, -(monday+6)],
        schedule:{stage:0,last:monday+6,due:monday+7}},
      {slug:"tim-kiem", title:"Tìm kiếm tuần tự", topic:"Tìm kiếm",
        question:"Dò theo thứ tự nào?", answer:"Từ đầu dãy",
        reviews:[-(monday-7), monday-4, monday],
        schedule:{stage:4,last:monday,due:monday+14}},
      {slug:"sap-xep", title:"Sắp xếp", topic:"Sắp xếp nổi bọt",
        question:"So sánh hai phần tử nào?", answer:"Hai phần tử kề nhau",
        reviews:[monday+13], schedule:{stage:1,last:monday+13,due:monday+14}},
    ]);
    await page.evaluate(value => localStorage.setItem("vt-recall-1",value), seed);
    await context.setOffline(true);
    const deck = page.locator("#recall-deck");
    const report = deck.locator("[data-weekly-report]");
    const plan = deck.locator("[data-roadmap]");
    const days = plan.locator("[data-days] button");
    async function reload() {
      const response = await page.reload();
      assert(response.ok() && response.fromServiceWorker());
      assert.equal(await page.evaluate(()=>navigator.onLine), false);
      await report.waitFor();
      if(await report.getAttribute("open")===null) await report.locator("summary").first().click();
      await report.locator("[data-report-topic]").first().waitFor();
      await plan.waitFor();
      await days.first().waitFor();
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    async function preview(first) {
      await plan.locator("[data-next-week]").click();
      assert.equal(await days.count(),7);
      for(let i=0; i<7; i++) {
        const day = days.nth(i);
        const date = new Date((first+i)*86400000);
        const label = date.getUTCDate()+"/"+(date.getUTCMonth()+1);
        assert((await day.innerText()).includes(label), "Thiếu ngày "+label);
        await day.click();
        assert.equal(await day.getAttribute("aria-pressed"), "true");
        assert(await plan.locator("[data-day-action]").isHidden());
        if(!i && first===monday+14) assert.match(await plan.locator("[data-day-topics]").innerText(),/Tìm kiếm/);
      }
      assert.equal(await page.evaluate(()=>localStorage.getItem("vt-recall-1")), seed);
    }
    await reload();
    const graph = await report.locator('[data-report-topic="Đồ thị"]').innerText();
    assert.match(graph,/0\/2/);
    assert.match(graph,/2\/2/);
    const search = await report.locator('[data-report-topic="Tìm kiếm"]').innerText();
    assert.match(search,/1\/1/);
    assert.match(search,/1\/2/);
    assert.doesNotMatch(await report.innerText(),/Sắp xếp nổi bọt/);
    await preview(monday+14);
    // Local Monday rolls forward while UTC is still Sunday. Forecast spans New Year.
    await page.clock.setFixedTime(new Date("2026-12-21T00:02:00+07:00"));
    await reload();
    assert.match(await report.innerText(),/Sắp xếp nổi bọt/);
    await preview(monday+21);
    assert.deepEqual(errors,[]);
    console.log(width,"PASS Tổng kết tuần ngoại tuyến, xem trước tuần sau và đổi tuần");
  } finally {
    await context.close();
  }
}

async function main() {
  const server = host();
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  let browser;
  try {
    const origin = "http://127.0.0.1:"+server.address().port;
    browser = await chromium.launch({channel:"chrome"});
    for(const width of [360,820,1440]) await verify(browser,origin,width);
  } finally {
    await browser?.close();
    server.close();
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
