const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(8000);
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.evaluate(()=>document.fonts.ready);
    assert(await page.locator(".home-continue").isHidden());
    assert(await page.locator(".study-map").isHidden());
    for(const width of [320,390,768,1024,1440]){
      await page.setViewportSize({width,height:844});
      const size=await page.evaluate(()=>[document.documentElement.scrollWidth,document.body.scrollHeight,document.querySelector(".goal-grades").getBoundingClientRect().bottom]);
      console.log(width,...size);
      if(process.env.HOME_SHOT)await page.screenshot({path:process.env.TEMP+"/home05-"+width+".png"});
      assert(size[0]<=width&&size[2]<844);
      await page.locator(".site-explore").click();
      assert.equal(await page.locator("#explore-menu a").count(),27);
      assert.equal(await page.locator('#explore-menu a[href="/giao-vien/"]').count(),1);
      assert(await page.locator("#explore-menu").evaluate(el=>el.scrollWidth<=el.clientWidth));
      await page.keyboard.press("Escape");
      assert(await page.locator(".site-explore").evaluate(el=>el===document.activeElement));
    }
    await page.setViewportSize({width:390,height:844});
    await page.locator(".theme-toggle").first().click();
    await page.evaluate(()=>Promise.all(document.getAnimations().filter(a=>a.playState==="running"&&a.effect?.getTiming().iterations===1).map(a=>a.finished.catch(()=>{}))));
    await page.locator("#goal-0").focus();
    for(let n=1;n<4;n++){
      await page.keyboard.press("ArrowRight");
      assert(await page.locator("#start-"+n).isVisible());
      assert.equal(await page.locator(".goal-panel:visible").count(),1);
    }
    if(process.env.HOME_SHOT)await page.screenshot({path:process.env.TEMP+"/home05-light.png"});
    await page.keyboard.press("Home");
    assert.equal(await page.locator(".goal-grades a").count(),10);
    await page.context().setOffline(true);
    await page.getByRole("link",{name:"Tin học lớp 10",exact:true}).click();
    await page.waitForSelector(".sgk-row");
    await page.evaluate(()=>localStorage.setItem("vt-path:lesson:tim-kiem","later"));
    await page.goto(origin+"/");
    await page.locator("[data-continue-reading]").waitFor();
    assert.match(await page.locator("[data-continue-reading]").innerText(),/SGK lớp 10/);
    await page.locator("[data-continue-review]").waitFor();
    await page.locator(".welcome-tip [data-help]").click();
    await page.locator("#vt-guide[open]").waitFor();
    await page.keyboard.press("Escape");
    await page.goto(origin+"/#huy-hieu-1");
    await page.locator("#bo-suu-tap[open]").waitFor();
    await page.goto(origin+"/#thu-python");
    await page.locator("#thu-python[open]").waitFor();
    assert.deepEqual(errors,[]);
    console.log("PASS homepage, goals, menu, keyboard, return and offline");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
