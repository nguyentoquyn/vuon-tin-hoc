const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const server=require("./static08.cjs")();

async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({viewport:{width:1280,height:850}});
    const origin="http://127.0.0.1:"+server.address().port;
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(8000);
    await page.addInitScript(()=>{
      Object.defineProperty(navigator,"deviceMemory",{value:8});
      Object.defineProperty(navigator,"hardwareConcurrency",{value:8});
    });
    async function check(route,token="220ms"){
      await page.goto(origin+route);
      await page.evaluate(()=>document.fonts.ready);
      const data=await page.evaluate(()=>{
        const css=getComputedStyle(document.documentElement);
        return ["--vt-normal","--vt-rim","--vt-shadow-lift","--vt-lesson","--vt-radius-sm","--vt-spring"].map(k=>css.getPropertyValue(k).trim());
      });
      assert(data.every(Boolean),route+" missing tokens "+data.join("|"));
      const ms=s=>Math.round(parseFloat(s)*(s.endsWith("ms")?1:1000));
      assert.equal(ms(data[0]),ms(token),route);
      return data;
    }
    const dark=await check("/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const menu=page.locator("#explore-menu");
    const lite=page.locator("[data-lite-control]");
    await page.locator(".site-explore").click();
    assert.equal(await menu.evaluate(el=>getComputedStyle(el).animationName),"vt-open");
    await lite.check();
    assert.equal(await menu.evaluate(el=>getComputedStyle(el).animationName),"none");
    await page.keyboard.press("Escape");
    await check("/game/","110ms");
    await page.context().setOffline(true);
    await check("/","110ms");
    await page.locator(".site-explore").click();
    assert(await lite.isChecked());
    await lite.uncheck();
    await page.keyboard.press("Escape");
    await page.locator(".theme-toggle").first().click();
    const light=await check("/");
    assert.notEqual(light[1],dark[1]);
    assert.notEqual(light[3],dark[3]);
    await page.emulateMedia({reducedMotion:"reduce"});
    await check("/","0ms");
    await page.locator(".site-explore").click();
    assert.equal(await menu.evaluate(el=>getComputedStyle(el).animationName),"none");
    await page.keyboard.press("Escape");
    await page.context().setOffline(false);
    await page.emulateMedia({reducedMotion:"no-preference"});
    for(const route of ["/game/","/thu-vien/","/ban-do/","/chuong-trinh/sgk/","/bai-hoc/tim-kiem/","/mo-phong/tim-kiem/","/san-choi-python/","/tot-nghiep/","/tiet-hoc/","/sql-studio/","/web-studio/","/data-studio/","/logic-studio/"]){
      await check(route);
      for(const width of [360,820,1280]){
        await page.setViewportSize({width,height:844});
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),route+" overflow "+width);
      }
    }
    assert.deepEqual(errors,[]);
    console.log("PASS shared styles, normal/lite/reduced, themes, offline, Game and responsive routes");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
