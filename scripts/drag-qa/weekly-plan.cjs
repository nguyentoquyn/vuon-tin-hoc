// Run after npm run build with node scripts/drag-qa/weekly-plan.cjs.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const host = require("./static08.cjs");

async function verify(browser, origin, width) {
  const context = await browser.newContext({
    viewport: { width, height: width === 820 ? 1100 : 850 },
    isMobile: width < 1000, hasTouch: width < 1000,
    locale: "vi-VN", timezoneId: "Asia/Ho_Chi_Minh",
  });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(12000);
    const today = Date.UTC(2026,11,15) / 86400000;
    await page.clock.setFixedTime(new Date("2026-12-15T12:00:00+07:00"));
    await page.goto(origin + "/");
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout:30000});
    await page.evaluate(day => {
      // If the first card is remembered on schedule it won't be due tomorrow.
      // Deferring it should therefore visibly change the forecast.
      localStorage.setItem("vt-recall-1", JSON.stringify([
        {slug:"duyet-do-thi-bfs-dfs", title:"Duyệt đồ thị", topic:"Đồ thị",
          question:"BFS dùng cấu trúc nào?", answer:"Hàng đợi",
          reviews:[3-day,2-day,day-1], schedule:{stage:1,last:day-1,due:day}},
        {slug:"tim-kiem", title:"Tìm kiếm tuần tự", topic:"Tìm kiếm",
          question:"Dò theo thứ tự nào?", answer:"Từ đầu dãy",
          reviews:[day], schedule:{stage:2,last:day,due:day+3}},
      ]));
    },today);
    await context.setOffline(true);
    const deck = page.locator("#recall-deck");
    const plan = deck.locator("[data-roadmap]");
    const days = plan.locator("[data-days] button");
    const topics = plan.locator("[data-day-topics]");
    const action = plan.locator("[data-day-action]");
    const saved = () => page.evaluate(()=>JSON.parse(localStorage.getItem("vt-recall-1")));

    async function openPlan() {
      await plan.waitFor({state:"attached"});
      const closed = deck.locator("details[data-roadmap]:not([open]), [data-roadmap] details:not([open]), details:not([open]):has([data-roadmap])");
      if(await closed.count()) await closed.first().locator("summary").first().click();
      await days.first().waitFor();
      assert.equal(await days.count(),7);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    async function reload() {
      const response = await page.reload();
      assert(response.ok() && response.fromServiceWorker());
      assert.equal(await page.evaluate(()=>navigator.onLine),false);
      await openPlan();
    }
    async function select(i,expected) {
      const day = days.nth(i);
      await day.click();
      assert.equal(await days.and(plan.locator('[aria-pressed="true"]')).count(),1);
      assert.equal(await day.getAttribute("aria-pressed"),"true");
      for(const selector of ["[data-day-title]","[data-day-note]"]) {
        assert((await plan.locator(selector).innerText()).trim());
      }
      if(i>0) assert(await action.isHidden(),"Không học trước qua nút bắt đầu phiên hôm nay");
      if(expected) assert.match(await topics.innerText(),expected);
    }
    const count = async i => (await days.nth(i).locator("strong").innerText()).trim();
    await reload();
    const before = await saved();
    assert.equal(await count(1),"0");
    await select(3,/Tìm kiếm/i);
    await select(0,/Đồ thị/i);
    assert.doesNotMatch(await topics.innerText(),/Tìm kiếm/i);
    assert.deepEqual(await saved(),before,"Xem dự báo không làm thay đổi lịch");
    await action.click();
    assert.equal(await deck.locator("h3").innerText(),"BFS dùng cấu trúc nào?");
    await deck.locator("[data-flip]").click();
    await deck.locator("[data-later]").click();
    await openPlan();
    assert.equal(await count(1),"1");
    await select(1,/Đồ thị/i);
    const after = await saved();
    assert.equal(after[0].schedule.due,today+1);
    assert.deepEqual(after[1],before[1]);
    await reload();
    await select(1,/Đồ thị/i);
    await page.clock.setFixedTime(new Date("2026-12-16T12:00:00+07:00"));
    await reload();
    await select(2,/Tìm kiếm/i);
    await select(0,/Đồ thị/i);
    await action.click();
    await deck.locator("[data-flip]").click();
    await deck.locator("[data-know]").click();
    await openPlan();
    assert.equal((await saved())[0].schedule.due,today+2);
    assert.equal(await count(1),"1");
    assert.deepEqual(errors,[]);
    console.log(width,"PASS Lộ trình ngoại tuyến, xem trước, hẹn lại và đổi ngày");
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
