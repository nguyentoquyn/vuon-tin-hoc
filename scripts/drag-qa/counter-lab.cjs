const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  const {cases}=await import("../../src/lib/counterCases.ts");
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({isMobile:true,hasTouch:true,viewport:{width:360,height:850}});
    const origin="http://127.0.0.1:"+server.address().port;
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(10000);
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(origin+"/phan-vi-du/");
    await page.waitForSelector("astro-island:not([ssr]) .cx");
    const click=name=>page.locator(".cx").getByRole("button",{name,exact:true}).click();
    const input=page.locator("#cx-input");
    await click("So sánh");
    assert.equal(await page.locator(".cx-results").getAttribute("data-found"),"false");
    await input.fill("10");
    assert(await page.locator(".cx [role=alert]").isVisible());
    await input.fill("-3 -1 -2");
    await click("So sánh");
    assert.equal(await page.locator(".cx-table tbody tr").count(),3);
    await click("Thu gọn phản ví dụ");
    assert.equal((await input.inputValue()).split(" ").length,1);
    await click("Khôi phục dãy trước");
    assert.equal(await input.inputValue(),"-3 -1 -2");
    await page.reload();
    await page.getByText(/Tự tìm được 1\//).waitFor();
    for(const [i,c] of cases.entries()){
      await page.setViewportSize({width:[360,820,1440][i%3],height:860});
      await page.locator("#cx-case").selectOption(String(i));
      await click("Bíp tìm giúp");
      await page.locator(".cx-report").waitFor();
      assert.equal(await page.locator(".cx-report pre").textContent(),c.fix);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),c.id);
    }
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("vt-counter-v1")).length),1);
    assert.deepEqual(errors,[]);
    console.log("PASS offline, manual, shrink, restore, progress and assisted",cases.length);
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
