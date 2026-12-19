const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();

async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const origin="http://127.0.0.1:"+server.address().port;
  const browser=await chromium.launch({channel:"chrome"});
  try{
    for(const width of [390,768,1024,1440]){
      const page=await browser.newPage({
        viewport:{width,height:850},hasTouch:true,reducedMotion:"reduce",serviceWorkers:"block"
      });
      if(width===768||width===1440)await page.addInitScript(()=>localStorage.setItem("vuon-tin-theme","light"));
      page.setDefaultTimeout(12000);
      await page.goto(origin+"/ban-do/");
      await page.waitForSelector("astro-island:not([ssr]) .km-node");
      await page.getByRole("button",{name:"Phóng to",exact:true}).tap();
      await page.getByRole("button",{name:"115% · Đặt lại thu phóng"}).tap();
      await page.getByRole("button",{name:"100% · Đặt lại thu phóng"}).waitFor();
      await page.goto(origin+"/logic-studio/");
      await page.waitForSelector("astro-island:not([ssr]) .lg-pan");
      const input=page.getByRole("button",{name:/Đầu vào A · [01]/});
      const before=await input.getAttribute("aria-pressed");
      await input.tap();
      await page.getByRole("button",{name:"Đầu vào A · "+(before==="true"?0:1),pressed:before!=="true"}).waitFor();
      await page.locator(".quick-launch").first().tap();
      const search=page.locator("#quick-search input");
      await search.fill("tìm kiếm");
      // Constrain vertical space while typing, then switch to landscape.
      for(const size of [{width,height:340},{width:850,height:390}]){
        await page.setViewportSize(size);
        await page.waitForFunction(()=>{
          const field=document.querySelector("#quick-search input");
          const rect=field.getBoundingClientRect();
          return field===document.activeElement&&rect.top>=0&&rect.bottom<=innerHeight&&
            document.documentElement.scrollWidth<=innerWidth+1;
        });
        assert.equal(await search.inputValue(),"tìm kiếm");
      }
      await page.keyboard.press("Escape");
      await page.waitForSelector(".quick-launch:focus");
      console.log(width,"PASS touch, accessible names, resize, focus");
      await page.close();
    }
  } finally {await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
