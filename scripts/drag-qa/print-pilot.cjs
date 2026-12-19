// Export the same teacher and pupil layouts as the site's two print buttons.
const {chromium}=require("playwright-core");
const {mkdirSync}=require("node:fs");
const assert=require("node:assert/strict");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({serviceWorkers:"block",reducedMotion:"reduce"});
    await page.goto("http://127.0.0.1:"+server.address().port+"/giao-vien/");
    await page.waitForSelector("[data-print=plan]");
    await page.evaluate(()=>{window.print=()=>{}});
    await page.emulateMedia({media:"print"});
    mkdirSync("output/pdf",{recursive:true});
    for(const [mode,name] of [["plan","giao-an"],["sheet","phieu-hoc-sinh"]]){
      await page.evaluate(mode=>{
        document.querySelector('[data-print="'+mode+'"]').click();
        for(const plan of document.querySelectorAll(".td-plan"))plan.hidden=false;
      },mode);
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator(".td-sheet:visible").count(),3);
      assert.equal(await page.locator(".td-print-key:visible").count(),mode==="sheet"?0:3);
      await page.pdf({path:"output/pdf/"+name+"-vuon-tin-hoc.pdf",format:"A4",
        margin:{top:"13mm",bottom:"13mm",left:"12mm",right:"12mm"}});
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
