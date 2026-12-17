const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const server = require("./static08.cjs")();

async function run() {
  const {examPapers} = await import("../../src/lib/examPapers.ts");
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const page = await browser.newPage({viewport:{width:360,height:850}, reducedMotion:"reduce"});
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.setDefaultTimeout(15000);
    await page.goto(base+"/ngoai-tuyen/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const pack = page.locator('article[data-pack="python"]');
    await pack.getByRole("button",{name:/Tải gói Python/}).click();
    await pack.getByRole("link",{name:"Mở Python"}).waitFor({timeout:60000});
    await page.goto(base+"/thi-thu/");
    const room = page.locator(".vt-exam");
    const action = name => room.getByRole("button",{name,exact:true}).first();
    const timer = room.getByRole("timer");
    const editor = room.locator("textarea");
    const flag = room.locator("button[data-exam-flag]");
    const saved = ()=>page.evaluate(()=>JSON.parse(localStorage.getItem("vt-exam-1")));
    await action("Bắt đầu thi").waitFor();
    await page.context().setOffline(true);
    let now = Date.now();
    await page.clock.setFixedTime(new Date(now));
    for(const [i,level] of ["HSG","ICPC"].entries()) {
      if(i)await action("Về danh sách đề").click();
      await page.setViewportSize({width:i?1440:360,height:900});
      await action(level).click();
      await action("Bắt đầu thi").click();
      await timer.waitFor();
      const {run} = await saved();
      const paper = examPapers.find(p=>p.id===run.paper);
      assert.equal(paper.level,level);
      const deadline = run.start + paper.minutes*60000;
      const code = "print(-999)";
      await editor.fill(code);
      await flag.click();
      await room.getByRole("button",{name:/^B ·/}).first().click();
      await room.locator(".exam-flags button").first().click();
      assert.equal(await editor.inputValue(),code);
      now=deadline-59000;
      await page.clock.setFixedTime(new Date(now));
      const response = await page.reload();
      assert(response.ok() && response.fromServiceWorker());
      await timer.filter({hasText:"00:00:59"}).waitFor();
      assert.equal(await editor.inputValue(),code);
      assert.equal(await flag.getAttribute("aria-pressed"),"true");
      assert.equal((await saved()).run.start,run.start);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      if(!i){
        await action("Kết thúc").click();
        await action("Xác nhận nộp đề").evaluate(button=>{if(button instanceof HTMLButtonElement){button.click();button.click()}});
      } else {
        now=deadline+12000;
        await page.clock.setFixedTime(new Date(now));
        await page.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));
      }
      await room.getByRole("heading",{name:i?/Hết giờ/:/Đã nộp đề/}).first().waitFor({timeout:45000});
      await page.waitForFunction(n=>JSON.parse(localStorage.getItem("vt-exam-1")).records.length===n,i+1);
      const state = await saved();
      assert.equal(state.run.end,i?deadline:now);
      assert.equal(state.run.attempts.length,1);
      await page.reload();
      await action("Về danh sách đề").waitFor();
      assert.deepEqual(await saved(),state);
      now+=60000;
      await page.clock.setFixedTime(new Date(now));
      console.log("PASS",level,"offline, flags, reload, single result",i?"timeout":"double confirmation");
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
