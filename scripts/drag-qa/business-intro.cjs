const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();

async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const origin="http://127.0.0.1:"+server.address().port;
  const browser=await chromium.launch({channel:"chrome"});
  try{
    for(const width of [320,820,1440]){
      const page=await browser.newPage({
        viewport:{width,height:850},hasTouch:width<1000,
        reducedMotion:width===320?"reduce":"no-preference"
      });
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      page.setDefaultTimeout(15000);
      await page.addInitScript(light=>{
        if(light)localStorage.setItem("vuon-tin-theme","light");
        window.introEvents=[];
        document.addEventListener("vt-value",event=>{
          if(event.detail.startsWith("intro-"))window.introEvents.push(event.detail);
        });
      },width===1440);
      await page.goto(origin);
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      const intro=page.locator("#bip-intro");
      const seed=n=>intro.locator(".seeds button").filter({hasText:String(n)});
      const choose=async n=>{
        if(width<1000)await seed(n).tap();
        else await seed(n).press("Enter");
      };
      assert(await intro.evaluate(el=>el.open));
      assert.deepEqual(await page.evaluate(()=>window.introEvents),[]);
      await choose(6);
      assert.match(await intro.getByRole("status").textContent(),/2 nhỏ hơn 6/);
      for(const n of [2,6,4,2,4,2])await choose(n);
      assert.deepEqual(await intro.locator(".seeds b").allTextContents(),["2","4","6","8"]);
      assert.deepEqual(await page.evaluate(()=>window.introEvents),["intro-start","intro-finish"]);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      assert(await intro.locator("[data-grow]:focus").count());
      await intro.locator("[data-grow]").click();
      assert(await page.locator(".sprout-switch button:focus").count());
      await page.context().setOffline(true);
      const reload=await page.reload();
      assert(reload.ok()&&reload.fromServiceWorker());
      assert(!(await intro.evaluate(el=>el.open)));
      await intro.locator("summary").click();
      for(const n of [2,6,4,2,4,2])await choose(n);
      await intro.locator("[data-replay]").click();
      assert.deepEqual(await intro.locator(".seeds b").allTextContents(),["6","2","8","4"]);
      await page.locator("#goal-3").click();
      await page.locator('#start-3 a[href="/giao-vien/"]').click();
      await page.waitForURL(origin+"/giao-vien/");
      await page.locator("main h1").waitFor();
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(width,"PASS first visit, correction, finish, counters, offline replay, teacher link");
    }
  }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
