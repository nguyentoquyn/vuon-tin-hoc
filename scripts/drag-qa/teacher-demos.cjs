// Run against dist after the production build.
const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const server=require("./static08.cjs")();

async function run(){
  const {teacherDemos}=await import("../../src/data/teacherDemos.ts");
  const {draftKey,encodePlan}=await import("../../src/lib/classPlan.ts");
  const draft=encodePlan({title:"Nháp cũ",steps:[{id:"lab-logic-studio",minutes:15}]});
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const origin="http://127.0.0.1:"+server.address().port;
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({viewport:{width:320,height:780}});
    page.setDefaultTimeout(15000);
    const errors=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:45000});
    await page.evaluate(([key,value])=>localStorage.setItem(key,value),[draftKey,draft]);
    await page.context().setOffline(true);
    for(const [i,demo] of teacherDemos.entries()){
      const width=[320,768,1440][i];
      await page.setViewportSize({width,height:840});
      await page.goto(origin+"/giao-vien/");
      await page.locator('[data-pick="'+demo.id+'"]').click();
      const article=page.locator(".td-plan:visible");
      await article.getByRole("heading",{name:demo.title}).waitFor();
      assert.equal(await article.count(),1);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await article.locator("summary").click();
      await article.locator("[data-project]").click();
      const board=page.locator(".td-board[open]");
      assert.equal(await board.locator("h3").textContent(),demo.questions[0]);
      assert(!(await board.innerText()).includes(demo.answer));
      assert(await board.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
      await page.keyboard.press("ArrowRight");
      assert.equal(await board.locator("h3").textContent(),demo.questions[1]);
      await page.keyboard.press("Escape");
      await board.waitFor({state:"hidden"});
      await page.evaluate(()=>{window.print=()=>{}});
      for(const mode of ["sheet","plan"]){
        await article.locator('[data-print="'+mode+'"]').click();
        await page.emulateMedia({media:"print"});
        assert.equal(await page.locator(".td-sheet:visible").count(),1);
        assert.equal(await page.locator(".td-sheet details:visible").count(),0);
        assert.equal(await page.locator(".td-print-key:visible").count(),mode==="sheet"?0:1);
        await page.emulateMedia({media:"screen"});
      }
      await article.locator("[data-open]").click();
      await page.waitForFunction(id=>document.querySelector(".template-controls select:last-of-type")?.value===id,demo.id);
      const current=page.locator(".planner .plan-card input").first();
      assert.equal(await current.inputValue(),"Nháp cũ");
      const apply=page.getByRole("button",{name:"Dùng mẫu 45 phút"});
      page.once("dialog",dialog=>dialog.dismiss());
      await apply.click();
      assert.equal(await current.inputValue(),"Nháp cũ");
      page.once("dialog",dialog=>dialog.accept());
      await apply.click();
      assert.match(await current.inputValue(),/Lớp .* · Bài /);
      await page.evaluate(([key,value])=>localStorage.setItem(key,value),[draftKey,draft]);
      console.log(width,demo.id,"PASS offline print, template and draft protection");
    }
    assert.deepEqual(errors,[]);
  } finally {await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
