const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const server = require("./static08.cjs")();

async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const page=await browser.newPage({viewport:{width:360,height:800}});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(12000);
    await page.goto(origin);
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const actor=page.locator(".welcome-tip .vt-bip");
    const reading=page.locator("[data-continue-reading]");
    const panel=page.locator(".home-continue");
    assert.equal(await actor.getAttribute("data-pose"),"welcome");
    assert(await panel.isHidden());
    await page.evaluate(()=>{
      sessionStorage.setItem("vt-reading",JSON.stringify({path:"/bai-hoc/no-longer-here/",title:"Mã cũ"}));
      localStorage.setItem("vt-path:lesson:no-longer-here","later");
    });
    await page.reload();
    assert.equal(await actor.getAttribute("data-pose"),"watch");
    assert(await panel.isHidden());
    assert(await page.locator("#goal-0").isVisible());
    await page.evaluate(()=>{
      sessionStorage.setItem("vt-reading",JSON.stringify({
        path:"/bai-hoc/tim-kiem/",title:"Tìm kiếm",section:"vi-du",label:"Ví dụ"
      }));
      localStorage.setItem("vt-path:lesson:tim-kiem","later");
    });
    await page.reload();
    assert.match(await reading.innerText(),/Lớp 7[\s\S]*Tìm kiếm[\s\S]*Ví dụ/);
    assert.equal(await reading.getAttribute("href"),"/bai-hoc/tim-kiem/#vi-du");
    assert(await page.locator("[data-continue-review]").isHidden());
    for(const width of [320,390,820,1440]){
      await page.setViewportSize({width,height:800});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await page.locator("[data-change-purpose]").click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),"goal-0");
    await page.keyboard.press("ArrowRight");
    await page.reload();
    assert(await page.locator("#start-1").isVisible());
    await page.locator("[data-change-purpose]").click();
    assert.equal(await page.evaluate(()=>document.activeElement.id),"goal-1");
    await page.context().setOffline(true);
    await page.waitForFunction(()=>document.querySelector("[data-continue-reading]").pathname==="/ngoai-tuyen/");
    await reading.click();
    await page.waitForURL(origin+"/ngoai-tuyen/");
    await page.context().setOffline(false);
    await page.goto(origin+"/bai-hoc/tim-kiem/");
    await page.waitForFunction(async()=>!!await caches.match("/bai-hoc/tim-kiem/"));
    await page.goto(origin);
    await page.context().setOffline(true);
    await page.reload();
    await reading.click();
    await page.waitForURL(url=>url.pathname==="/bai-hoc/tim-kiem/");
    assert.deepEqual(errors,[]);
    console.log("PASS welcome once, stale progress, section resume, goals, cached and missing lessons offline");
  }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
