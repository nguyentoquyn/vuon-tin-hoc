const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const server = require("./static08.cjs")();

server.listen(0, "127.0.0.1", async () => {
  const browser = await chromium.launch({channel:"chrome"});
  const origin = "http://127.0.0.1:" + server.address().port;
  try {
    for (const width of [360,820,1280]) {
      const touch = width < 900;
      const page = await browser.newPage({
        viewport:{width,height:880},hasTouch:touch,isMobile:touch,
        reducedMotion:width===820?"reduce":"no-preference"
      });
      page.setDefaultTimeout(15000);
      await page.goto(origin+"/bai-hoc/tim-kiem/");
      const snippet = page.locator(".prose pre").filter({hasText:"def tim_tuan_tu"}).first();
      await snippet.scrollIntoViewIfNeeded();
      const lab = snippet.locator("xpath=following-sibling::*[@data-python-example][1]");
      await lab.locator(".python-try-example").click();
      const editor=lab.locator(".trace-editor");
      await editor.fill("for i in range(20):\n    print(i)");
      await lab.locator(".python-key-run").click();
      const rail=lab.locator(".python-seek input:enabled");
      await rail.waitFor({timeout:45000});
      await rail.press("Home");
      await lab.locator(".py-switches select").selectOption("2");
      await lab.locator(".py-start").click();
      await lab.locator(".py-deck[data-running=true]").waitFor();
      await rail.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
      const box=await rail.boundingBox();
      const y=box.y+box.height/2;
      const x=t=>box.x+t*box.width;
      if(touch) {
        const session=await page.context().newCDPSession(page);
        for(const [type,t] of [["touchStart",.1],["touchMove",.4],["touchMove",.7],["touchEnd",0]]){
          await session.send("Input.dispatchTouchEvent",{type,touchPoints:t?[{x:x(t),y}]:[]});
        }
      } else {
        await page.mouse.move(x(.1),y);
        await page.mouse.down();
        await page.mouse.move(x(.7),y,{steps:8});
        await page.mouse.up();
      }
      await lab.locator(".py-deck[data-running=false]").waitFor();
      const fraction=await rail.evaluate(el=>Number(el.value)/Number(el.max));
      assert.ok(fraction>.55 && fraction<.85,"drag to 70%: "+fraction);
      await rail.press("End");
      await lab.getByRole("button",{name:"Chạy lại",exact:true}).click();
      await lab.locator(".py-deck[data-running=true]").waitFor();
      await lab.locator(".py-start").click();
      await lab.locator(".py-deck[data-running=false]").waitFor();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      console.log("Python drag, pause and replay",width,"PASS");
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
});
