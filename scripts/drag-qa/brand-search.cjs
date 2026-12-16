const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({serviceWorkers:"block"});
    page.setDefaultTimeout(8000);
    const origin="http://127.0.0.1:"+server.address().port;
    await page.goto(origin+"/");
    assert((await page.title()).includes("Vườn Tin Học"));
    assert.equal((await page.locator(".brand").innerText()).trim(),"Vườn Tin Học");
    for(const width of [320,360,390,768,1024,1280,1440]){
      await page.setViewportSize({width,height:850});
      assert(await page.evaluate(()=>{
        const logo=document.querySelector(".brand").getBoundingClientRect();
        const tools=document.querySelector(".header-tools").getBoundingClientRect();
        return logo.right<=tools.left+1 && tools.right<=innerWidth+1;
      }),"Header "+width);
    }
    await page.route("**/tim-nhanh.json",route=>route.abort());
    await page.locator(".quick-launch").click();
    await page.locator(".quick-retry").waitFor();
    const input=page.locator("#quick-search input");
    const first=page.locator("#quick-results a").first();
    await input.fill("san choi python");
    assert.equal(await first.getAttribute("href"),"/san-choi-python/");
    await page.unroute("**/tim-nhanh.json");
    await page.locator(".quick-retry").click();
    await page.locator("#quick-results:not([aria-busy])").waitFor();
    for(const [q,url] of [["phong kham","/phong-kham/"],["sao luu","/goc-hoc-tap/"],["Dijkstra","/mo-phong/dijkstra/"]]){
      await input.fill(q);
      await page.locator('#quick-results a[href="'+url+'"]').waitFor();
    }
    await input.fill("doc ma cung bip");
    await input.press("Enter");
    await page.waitForURL("**/doc-ma/");
    console.log("PASS brand, responsive header, offline search fallback, retry and keyboard");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
