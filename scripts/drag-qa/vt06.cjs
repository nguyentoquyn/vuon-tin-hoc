const assert = require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();

async function verify(browser,base,width){
  const p=await browser.newPage({viewport:{width,height:850},hasTouch:width<900,
    isMobile:width<900,reducedMotion:width===360?"reduce":"no-preference"});
  const errors=[];
  p.on("pageerror",e=>errors.push(e.message));
  p.setDefaultTimeout(9000);
  const go=slug=>p.goto(base+"/bai-hoc/"+slug+"/");
  const loc=s=>p.locator(s);
  const open=loc("[data-sheet-step]");
  const jump=loc("[data-try-step]");
  await go("tim-kiem");
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
  if(width===360)await loc(".theme-toggle").first().click();
  await p.evaluate(()=>document.fonts.ready);
  const heading=loc(".prose > h2").nth(2);
  await heading.evaluate(n=>n.scrollIntoView({block:"center",behavior:"instant"}));
  const position=n=>n.evaluate(n=>n.getBoundingClientRect().top);
  const y=await position(heading);
  await jump.click();
  assert(await loc("#thu-cung-bip").evaluate(n=>n===document.activeElement));
  assert(await loc("#thu-cung-bip").evaluate(n=>n.getBoundingClientRect().top>=0));
  await loc(".ial-options button").last().click();
  const reflect=loc("#thu-cung-bip .mini-reflect");
  await reflect.locator("summary").click();
  assert.match(await reflect.innerText(),/ô giữa/);
  await jump.click();
  assert(Math.abs(await position(heading)-y)<14,"lost reader anchor");
  const launch=loc('[data-launch="simulation"]').first();
  await launch.evaluate(n=>n.scrollIntoView({block:"center",behavior:"instant"}));
  const top=await position(launch);
  // Simulate a missing document at the origin, including requests from the SW.
  const fail=req=>{if(req.url.startsWith("/mo-phong/tim-kiem/"))req.url="/missing-vt06/"};
  server.prependListener("request",fail);
  await launch.click();
  await loc("#play-board [data-retry]").waitFor();
  assert.equal(await loc("#play-board iframe").count(),0);
  server.off("request",fail);
  await loc("#play-board [data-retry]").click();
  await loc("#play-board:not([data-loading]) iframe").waitFor();
  await loc("#play-board button").first().click();
  assert(await loc("#play-board").isHidden());
  assert(Math.abs(await position(launch)-top)<16,"lost launch position");
  await go("a-star-tim-duong-heuristic");
  assert.equal(await loc("#thuc-hanh-cung-bip").count(),0);
  await p.context().setOffline(true);
  for(const slug of ["a-star-tim-duong-heuristic","tim-kiem"]){
    await go(slug);
    await open.waitFor();
    await open.click();
    const sheet=loc("#reader-sheet[open]");
    assert.equal(await sheet.locator("a").getAttribute("href"),"/cheatsheet/"+slug+"/");
    assert((await sheet.locator("li").count())>=2);
    assert(await sheet.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
    await p.keyboard.press("Escape");
    assert(await open.evaluate(n=>document.activeElement===n));
    if(slug==="a-star-tim-duong-heuristic"){
      await jump.click();
      const review=loc("#lesson-review");
      await review.getByRole("button",{name:/Thử sức/}).click();
      await review.getByRole("button",{name:"Lật xem lời giải"}).click();
      assert.match(await review.innerText(),/Nói lại cho Bíp/);
      assert.equal(await loc("#play-board").count(),0);
    }
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  assert.deepEqual(errors,[]);
  console.log(width,"PASS inline reflection, reading anchor, failed simulation + retry, offline sheets");
  await p.context().close();
}
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    for(const width of [360,820,1440])await verify(browser,"http://127.0.0.1:"+server.address().port,width);
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
