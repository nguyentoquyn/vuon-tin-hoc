// Run after npm run build: node scripts/drag-qa/daily-recall.cjs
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
    const day = Date.UTC(2026, 11, 15) / 86400000;
    await page.clock.setFixedTime(new Date("2026-12-15T12:00:00+07:00"));
    await page.goto(origin + "/");
    await page.waitForFunction(() => navigator.serviceWorker.controller, null, {timeout:30000});
    // Seed once, after the first load, so reloading really tests persistence.
    await page.evaluate(today => {
      const cards = Array.from({length:8}, (_, i) => ({
        title: "Bài " + i, question: "Câu " + i, answer: "Đáp án " + i,
        slug: i===0?"duyet-do-thi-bfs-dfs":"daily-" + i, topic: i < 2 ? "Đồ thị" : "Dãy số",
        reviews: i === 0 ? [3-today, 2-today, 1-today] : [],
        schedule: i === 7 ? {stage:3, last:today, due:today+7}
          : i === 0 ? {stage:0, last:today-1, due:today}
          : {stage:1, last:today-1, due:today},
      }));
      localStorage.setItem("vt-recall-1",JSON.stringify(cards));
    }, day);
    await context.setOffline(true);
    async function reload() {
      const response = await page.reload();
      assert(response.ok() && response.fromServiceWorker());
      assert.equal(await page.evaluate(()=>navigator.onLine),false);
    }
    const deck = page.locator("#recall-deck");
    const daily = deck.locator("[data-daily]");
    const status = deck.locator("[data-daily-status]");
    const question = deck.locator("h3");
    const seen = new Set();
    async function answer() {
      await question.waitFor();
      const text = await question.innerText();
      assert(!seen.has(text), "Phiên ôn lặp câu " + text);
      assert.notEqual(text,"Câu 7","Không chọn câu chưa tới hạn");
      seen.add(text);
      const reason = deck.locator("[data-reason]");
      await reason.waitFor();
      assert((await reason.innerText()).trim());
      const draft=deck.locator("[data-teach] textarea");
      assert.equal(await draft.inputValue(),"");
      if(seen.size===1) {
        const stored=()=>page.evaluate(()=>localStorage.getItem("vt-recall-1"));
        const before=await stored();
        await draft.fill("Bản nháp <i>riêng</i>");
        await deck.locator("[data-flip]").click();
        assert.equal(await draft.isEditable(),false);
        assert.equal(await draft.inputValue(),"Bản nháp <i>riêng</i>");
        await deck.locator("[data-reflect] button").click();
        assert.equal(await draft.inputValue(),"");
        assert(await deck.locator("[data-answer]").isHidden());
        assert(await deck.locator("[data-know]").isHidden());
        assert.equal(await stored(),before);
        await draft.fill("Giải thích lần hai");
      }
      await deck.locator("[data-flip]").click();
      assert.equal(await deck.locator("[data-answer]").innerText(),text.replace("Câu","Đáp án"));
      await deck.locator(text==="Câu 0"?"[data-later]":"[data-know]").click();
    }
    await reload();
    await deck.locator("[data-skills] summary").click();
    const groups=deck.locator("[data-groups] button");
    assert.equal(await groups.count(),3);
    await groups.filter({hasText:"Đồ thị"}).click();
    await question.waitFor();
    assert.match(await question.innerText(),/^Câu [01]$/);
    assert.equal(await deck.locator("[data-answer]").textContent(),"");
    assert.equal(await deck.locator("[data-round]").getAttribute("max"),"2");
    await deck.locator("[data-stop]").click();
    await daily.click();
    await answer();
    await question.waitFor();
    const pending = await question.innerText();
    await deck.locator("[data-stop]").click();
    await reload();
    await daily.waitFor();
    assert.match(await status.innerText(),/1\s*\/\s*5/);
    await daily.click();
    await question.waitFor();
    assert.equal(await question.innerText(),pending,"Tiếp tục đúng câu chưa ôn");
    for(let i=1;i<5;i++) await answer();
    assert(seen.has("Câu 0"),"Cần ưu tiên câu nhiều lần chưa nhớ");
    await reload();
    await status.waitFor();
    assert.match(await status.innerText(),/5\s*\/\s*5/);
    assert(await daily.isHidden(),"Không tạo phiên trùng ngày dù còn câu đến hạn");
    const reviewed = await page.evaluate(today => JSON.parse(localStorage.getItem("vt-recall-1"))
      .filter(card=>card.reviews?.some(d=>Math.abs(d)===today)).length,day);
    assert.equal(reviewed,5);
    const tips=deck.locator("[data-followup]");
    await tips.locator("strong").waitFor();
    assert.equal(await tips.locator("strong").innerText(),"Đồ thị");
    assert.equal(await tips.locator("span[data-kind]").count(),3);
    assert.equal(await tips.locator("a").count(),0);
    await context.setOffline(false);
    await tips.locator('a[href="/mo-phong/bfs/"]').waitFor();
    assert.equal(await tips.locator("a").count(),3);
    await context.setOffline(true);
    await tips.locator("span[data-kind]").first().waitFor();
    await tips.locator("button").click();
    assert.equal(await question.innerText(),"Câu 0");
    await deck.locator("[data-stop]").click();
    await page.clock.setFixedTime(new Date("2026-12-16T12:00:00+07:00"));
    await reload();
    await daily.waitFor();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await daily.click();
    await question.waitFor();
    assert.notEqual(await question.innerText(),"Câu 7");
    assert.deepEqual(errors,[]);
    console.log(width,"PASS Ôn cá nhân hóa ngoại tuyến, tiếp tục và đổi ngày");
  } finally {
    await context.close();
  }
}

async function main() {
  const server=host();
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  let browser;
  try {
    const origin="http://127.0.0.1:"+server.address().port;
    browser=await chromium.launch({channel:"chrome"});
    for(const width of [360,820,1440]) await verify(browser,origin,width);
  } finally {
    await browser?.close();
    server.close();
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
