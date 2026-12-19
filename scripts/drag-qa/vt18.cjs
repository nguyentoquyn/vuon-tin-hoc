// Warm and offline navigation in a single controlled PWA session.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const server = require("./static08.cjs")();
const median = values => [...values].sort((a,b)=>a-b)[Math.floor(values.length/2)];

async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const origin="http://127.0.0.1:"+server.address().port;
  const browser=await chromium.launch({channel:"chrome"});
  try {
    const page=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true});
    page.setDefaultTimeout(20000);
    const client=await page.context().newCDPSession(page);
    await client.send("Emulation.setCPUThrottlingRate",{rate:4});
    await client.send("Emulation.setHardwareConcurrencyOverride",{hardwareConcurrency:4});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.goto(origin);
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    for(const [route,selector] of [["/","#bo-suu-tap"],["/ban-do/",".km-node"],["/logic-studio/",".lg-pan button"]]){
      await page.context().setOffline(false);
      await page.goto(origin+route);
      for(const offline of [false,true]){
        await page.context().setOffline(offline);
        const ready=[],reaction=[],frames=[];
        for(let i=0;i<3;i++){
          const response=await page.reload();
          assert(response.ok() && (!offline||response.fromServiceWorker()),route);
          await page.waitForSelector(selector);
          await page.waitForFunction(()=>!document.querySelector('astro-island[ssr][client=load]'));
          ready.push(await page.evaluate(()=>Math.round(performance.now())));
          if(route==="/"){
            await page.locator("#bo-suu-tap summary").tap();
            await page.locator("[data-medal]").first().waitFor();
          }else if(route==="/logic-studio/"){
            const input=page.locator(selector).first();
            const before=await input.getAttribute("aria-pressed");
            await input.tap();
            await page.waitForFunction(previous=>document.querySelector(".lg-pan button").getAttribute("aria-pressed")!==previous,before);
          }else{
            const view=page.locator(".km-view");
            await view.scrollIntoViewIfNeeded();
            const box=await view.boundingBox();
            const start=await view.evaluate(el=>{
              window.intervals=[];
              let previous=performance.now();
              function tick(now){
                if(now>previous)window.intervals.push(now-previous);
                previous=now;
                window.vtAnimationHandle=requestAnimationFrame(tick);
              }
              window.vtAnimationHandle=requestAnimationFrame(tick);
              el.addEventListener("pointerdown",()=>window.downAt=performance.now(),{once:true});
              el.addEventListener("scroll",()=>window.movedAt=performance.now(),{once:true});
              return el.scrollTop;
            });
            const touch=(type,y)=>client.send("Input.dispatchTouchEvent",{type,touchPoints:y?[{x:box.x+box.width/2,y:box.y+y}]:[]});
            await touch("touchStart",220);
            for(let step=1;step<=12;step++)await touch("touchMove",220-step*12);
            await touch("touchEnd");
            await page.waitForFunction(y=>document.querySelector(".km-view").scrollTop>y&&window.movedAt>window.downAt,start);
            const data=await page.evaluate(()=>{
              cancelAnimationFrame(window.vtAnimationHandle);
              return [Math.round(window.movedAt-window.downAt),window.intervals];
            });
            reaction.push(data[0]);
            assert(data[1].length>1);
            frames.push(...data[1]);
          }
        }
        console.log({route,offline,readyMs:median(ready),...(frames.length?{
          firstScrollMs:median(reaction),frameMs:+median(frames).toFixed(1)
        }:{})});
      }
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
