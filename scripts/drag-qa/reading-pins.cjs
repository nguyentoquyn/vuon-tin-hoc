const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    for(const width of [360,820,1440]){
      const page=await browser.newPage({viewport:{width,height:850},isMobile:width<900,hasTouch:width<900});
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      page.setDefaultTimeout(12000);
      const origin="http://127.0.0.1:"+server.address().port;
      const path="/bai-hoc/tim-kiem/";
      await page.goto(origin+path);
      await page.waitForFunction(()=>navigator.serviceWorker.controller);
      await page.getByRole("button",{name:"Lưu ngoại tuyến",exact:true}).click();
      await page.locator(".offline-copy[data-saved]").waitFor({timeout:35000});
      const btn=page.locator(".pin-section").nth(1);
      const id=await btn.evaluate(el=>el.parentElement.id);
      await btn.click();
      const editor=page.locator("#pin-editor");
      const note="Cần hỏi thêm <b>vì sao?</b>";
      await editor.locator("textarea").fill(note);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await editor.locator("button[type=submit]").click();
      assert.equal(await btn.getAttribute("data-saved"),"true");
      const pins=page.locator("#reading-pins");
      for(const route of ["/thu-vien/","/ngoai-tuyen/"]){
        if(route==="/ngoai-tuyen/")await page.context().setOffline(true);
        await page.goto(origin+route);
        await pins.locator("summary").click();
        assert.equal(await pins.locator("p").innerText(),note);
        assert.equal(await pins.locator("b").count(),0);
      }
      await pins.locator("a").click();
      await btn.waitFor();
      assert.equal(decodeURIComponent(new URL(page.url()).hash),"#"+id);
      await btn.press("Enter");
      assert.equal(await editor.locator("textarea").inputValue(),note);
      await editor.locator("[data-delete]").click();
      assert(await pins.isHidden());
      assert.deepEqual(errors,[]);
      await page.close();
      console.log(width,"PASS ghim, ghi chú và đọc tiếp ngoại tuyến");
    }
  }finally{await browser.close();server.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1});
