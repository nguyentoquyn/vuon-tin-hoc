const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage();
    const origin="http://127.0.0.1:"+server.address().port;
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(9000);
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.keyboard.press("Control+k");
    await page.locator("#quick-results:not([aria-busy])").waitFor();
    for(const [q,part] of [["pyhton","python"],["game Dijkstra","may=dijkstra&"],["chạy thử mã Python","san-choi-python"],["mô phỏng BFS","mo-phong/"],["KNTT Tin 11 KHMT tr. 69","tin-11-cs"]]){
      await page.locator("#quick-search input").fill(q);
      await page.waitForFunction(p=>document.querySelector("#quick-results a")?.href.includes(p),part);
    }
    await page.keyboard.press("Escape");
    await page.context().setOffline(false);
    await page.goto(origin+"/thu-vien/?q="+encodeURIComponent("bài 16 Python"));
    await page.locator('.catalog-direct a[href*="bai=16"]').first().waitFor();
    for(const width of [320,390,768,1366]){
      await page.setViewportSize({width,height:870});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow "+width);
    }
    await page.context().setOffline(true);
    await page.reload();
    const input=page.locator(".catalog input[name=q]");
    await input.fill("lớp 10 bài 16");
    await page.locator('.catalog-direct a[href*="tin-10&"][href*="bai=16"]').first().waitFor();
    await input.fill("game Dijkstra");
    await page.locator('.catalog-direct a[href*="may=dijkstra&"]').waitFor();
    await page.locator('.catalog-kind-picker [data-kind="tro-choi"]').click();
    await page.locator('.catalog-direct a[href*="may=dijkstra&"]').waitFor();
    await page.locator('.catalog-kind-picker [data-kind=""]').click();
    await input.fill("mô phỏng binary serach");
    await page.locator('.catalog-card a[href*="/mo-phong/"]').first().waitFor();
    await input.fill("SQL lớp 11");
    await page.locator(".catalog-card").first().waitFor();
    assert.deepEqual(errors,[]);
    console.log("PASS search offline, intent, game, typo, SGK, library, responsive layout");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
