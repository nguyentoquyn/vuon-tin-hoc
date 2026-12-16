const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage();
    page.on("console",msg=>{if(msg.type()==="error")console.log(msg.text().slice(0,180))});
    page.on("pageerror",e=>console.log(e.message));
    page.setDefaultTimeout(10000);
    const origin="http://127.0.0.1:"+server.address().port;
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(origin+"/web-studio/");
    const click=name=>page.locator(".web-lab").getByRole("button",{name,exact:true}).click();
    const frame=page.frameLocator(".web-lab iframe");
    await frame.locator("button").click();
    await page.getByText("log · Số lần tưới 1").waitFor();
    const editor=page.locator(".web-lab textarea");
    await click("CSS");
    await editor.fill("body{background:rgb(25, 42, 35)}");
    await page.waitForTimeout(900);
    assert.equal(await frame.locator("body").evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(25, 42, 35)");
    await click("HTML");
    await editor.fill("<h2>Xin chào!</h2>");
    await click("JavaScript");
    await editor.fill('console.log(document.querySelector("h2").textContent)');
    await page.getByText("log · Xin chào!").waitFor();
    await click("Lưu");
    await page.reload();
    await page.getByLabel("Dự án đã lưu").selectOption("0");
    assert.equal(await page.locator(".web-lab iframe").count(),0);
    await click("▶ Chạy");
    await page.getByText("log · Xin chào!").waitFor();
    for(const width of [360,820,1440]){
      await page.setViewportSize({width,height:850});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width));
    }
    await click("Điện thoại");
    assert((await page.locator(".web-lab iframe").boundingBox()).width<=360);
    await click("JavaScript");
    await editor.fill('console.log(localStorage.length)');
    await click("▶ Chạy");
    await page.locator(".web-lab pre").filter({hasText:"SecurityError"}).waitFor();
    await click("Dừng");
    assert.equal(await page.locator(".web-lab iframe").count(),0);
    console.log("PASS offline HTML CSS JS, console, save, reload, sandbox, responsive");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
