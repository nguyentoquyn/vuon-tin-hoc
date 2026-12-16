const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  const {workshops}=await import("../../src/lib/workshopData.ts");
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({viewport:{width:360,height:850},isMobile:true,hasTouch:true});
    const origin="http://127.0.0.1:"+server.address().port;
    page.setDefaultTimeout(15000);
    await page.goto(origin+"/ngoai-tuyen/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const pack=page.locator('article[data-pack="python"]');
    await pack.getByRole("button",{name:/Tải gói Python/}).click();
    await pack.getByRole("link",{name:"Mở Python"}).waitFor({timeout:60000});
    await page.context().setOffline(true);
    await page.goto(origin+"/san-choi-python/#du-an");
    const click=name=>page.getByRole("button",{name,exact:true}).click();
    const code=page.locator(".trace-editor");
    await page.locator(".ws-cards article").first().getByRole("button").click();
    await click("Kiểm tra chặng");
    await page.locator(".python-code summary").filter({hasText:"Đối chiếu dữ liệu"}).waitFor();
    for(const [i,step] of workshops[0].steps.entries()){
      await page.setViewportSize({width:[360,820,1440][i],height:850});
      await code.fill(step.solution);
      await click("Kiểm tra chặng");
      await page.locator(".ws-brief li[data-done=true]").nth(i).waitFor();
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await click("Lưu dự án");
      if(i===0){
        await page.reload();
        await page.locator(".studio-shelf summary").click();
        await page.locator(".studio-shelf button").click();
        assert.equal(await code.inputValue(),step.solution);
        assert.equal(await page.locator(".ws-brief li[data-done=true]").count(),1);
      }
    }
    await page.locator(".ws-finish").waitFor();
    await click("Chạy ngay");
    await page.getByText("Đã chạy xong",{exact:true}).waitFor();
    assert.equal((await page.locator(".trace-output pre").innerText()).trim(),workshops[0].steps[2].tests[0][1]);
    console.log("PASS offline workshop, failed attempt, save/resume, completion and output");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
