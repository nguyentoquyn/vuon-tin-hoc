const assert = require("node:assert/strict");
const {chromium} = require("playwright-core");
const server = require("./static08.cjs")();
server.listen(0,"127.0.0.1",async()=>{
  const browser=await chromium.launch({channel:"chrome"});
  const base="http://127.0.0.1:"+server.address().port;
  try {
    const {advancedLabs}=await import("../../src/lib/advanced.ts");
    for(const width of [360,820,1440]){
      const viewport={width,height:900};
      const p=await browser.newPage({viewport,hasTouch:width<900,isMobile:width<900,reducedMotion:width===360?"reduce":"no-preference"});
      p.setDefaultTimeout(12000);
      await p.goto(base);
      await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
      if(width===360)await p.locator(".theme-toggle").first().click();
      const t=p.locator(".vt-time input[type=range]").first();
      for(const slug of ["bfs","tim-duong-kinh-cay-hai-luot-bfs","balo-0-1-quy-hoach-dong","ngan-xep-don-dieu"]){
        const lab=advancedLabs.find(l=>l.slug===slug), frames=lab.run(lab.examples[0].input);
        await p.goto(base+"/mo-phong/"+slug+"/");
        await p.waitForSelector("astro-island:not([ssr])");
        const value=()=>p.locator(".lab-input textarea").inputValue();
        const old=await value();
        if(slug==="bfs"){
          const dot=p.locator(".ge-map button").first();
          for(const action of ["Escape","resize","outside"]){
            await dot.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
            const r=await dot.boundingBox();
            await p.mouse.move(r.x+r.width/2,r.y+r.height/2);
            await p.mouse.down();
            await p.mouse.move(2,3,{steps:5});
            if(action==="Escape")await p.keyboard.press(action);
            if(action==="resize")await p.setViewportSize({width:900,height:width});
            await p.mouse.up();
            await p.setViewportSize(viewport);
            assert.equal(await value(),old);
          }
        }
        for(const key of ["ArrowRight","ArrowRight","ArrowRight","End","ArrowLeft","Home","ArrowRight"]){
          await t.press(key);
          const i=Number(await t.inputValue());
          if(key==="End")assert.equal(i,frames.length-1);
          if(key==="Home")assert.equal(i,0);
          if(i)assert.equal(await p.locator(".trace-change h2").textContent(),frames[i].title);
          if(slug==="bfs"&&i===3)assert.equal(await p.locator(".trace-pair").count(),2);
        }
        const code=p.locator(".trace-code");
        const open=await code.evaluate(n=>n.open);
        await code.locator("summary").click();
        assert.notEqual(await code.evaluate(n=>n.open),open);
        await p.locator(".vt-more summary").first().click();
        await p.locator(".vt-more select").first().selectOption("2");
        if(slug==="bfs"){
          await t.press("Home");
          await code.evaluate(el=>el.open=true);
          const repeated=frames[2].line;
          const visits=frames.flatMap((f,i)=>f.line===repeated?[i]:[]);
          const row=code.locator(".trace-line").nth(repeated);
          for(const step of [...visits,visits[0]]){
            await row.press("Enter");
            assert.equal(Number(await t.inputValue()),step);
          }
          const tools=p.locator(".studio-tools-toggle");
          if(await tools.isVisible())await tools.click();
          await p.getByRole("button",{name:"Ẩn kết quả",exact:true}).click();
          await t.press("End");
          assert.equal(await p.locator(".trace-lens,.trace-marks,.trace-line:enabled").count(),0);
          await p.getByRole("button",{name:"Hiện kết quả",exact:true}).click();
          assert.equal(await p.locator(".trace-lens").count(),1);
          await t.press("Home");
          const play=p.locator(".vt-play").first();
          await play.click();
          await p.waitForFunction(()=>Number(document.querySelector(".vt-time input").value)>1);
          await play.click();
          assert.equal(await p.locator(".vt-time").first().getAttribute("data-playing"),"false");
        }
        assert.equal(await value(),old);
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        console.log(width,slug);
      }
      await p.context().setOffline(true);
      await p.goto(base+"/mo-phong/bfs/");
      await p.waitForSelector("astro-island:not([ssr])");
      await t.press("End");
      assert.equal(await t.inputValue(),"24");
      await p.context().close();
      console.log(width,"offline OK");
    }
  } finally {await browser.close();server.close()}
});
