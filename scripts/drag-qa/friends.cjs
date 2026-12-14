const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const server = require("./static08.cjs")();

async function test() {
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  const origin = process.argv[2] || "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const sender = await browser.newPage({viewport:{width:360,height:800}});
    const guest = await browser.newPage({viewport:{width:820,height:1000}});
    const errors = [];
    for (const p of [sender,guest]) p.on("pageerror",e=>errors.push(e.message));
    await sender.goto(origin);
    await sender.waitForFunction(()=>navigator.serviceWorker.controller);
    await sender.context().setOffline(true);
    await sender.reload();
    const share = async p => {
      await p.locator("#bip-do-ban [data-share]").click();
      const dialog = p.locator("#friend-share");
      await dialog.locator("img").evaluate(img=>img.decode());
      assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth));
      const url = await dialog.locator("input").inputValue();
      await p.keyboard.press("Escape");
      return url;
    };
    const invitation = await share(sender);
    assert(invitation.startsWith(origin + "/#thach-do="));
    await sender.locator("#bip-do-ban [data-share]").click();
    await sender.locator("#friend-share [data-play]").click();
    await sender.locator(".invite").waitFor();
    await sender.locator("[data-exit]").click();
    await guest.clock.setFixedTime(new Date(Date.now()+86400000));
    await guest.goto(invitation);
    const panel = guest.locator("#bip-do-ban");
    await panel.locator(".invite").waitFor();
    const tiles = panel.locator(".tiles button");
    assert.deepEqual(await tiles.allTextContents(),await sender.locator("#bip-do-ban .tiles button").allTextContents());
    for(let round=0;round<3;round++){
      const numbers = (await tiles.allTextContents()).map(Number);
      let answer = numbers.indexOf(Math.min(...numbers));
      if(round===0) await tiles.first().click();
      if(round===1) {
        const target = Number((await panel.locator("h3").innerText()).match(/\d+/)[0]);
        answer = target<numbers[3]?1:5;
      }
      if(round===2){
        const sums=numbers.slice(1).map((x,i)=>x+numbers[i]);
        answer=sums.indexOf(Math.max(...sums));
      }
      await tiles.nth(answer).click();
      await panel.locator("footer button").click();
    }
    const reply = await share(guest);
    assert.equal(reply,invitation+".2");
    assert.equal(await guest.evaluate(()=>localStorage.getItem("vt-daily-v1")),null);
    await sender.locator("[data-join]").click();
    const field = sender.locator("#join-code input");
    await field.fill("ABC");
    await field.press("Enter");
    await sender.locator(".friends [role=alert]").filter({hasText:"Bíp"}).waitFor();
    await field.fill(reply.split("=")[1].toLowerCase());
    await field.press("Enter");
    await sender.locator(".invite").filter({hasText:"2/3"}).waitFor();
    await sender.locator("[data-exit]").click();
    assert.equal(await sender.locator("#daily-title").innerText(),"Bíp đố bạn");
    assert.deepEqual(errors,[]);
    console.log("PASS QR, offline code, next-day invitation, first-try score and return");
  } finally {await browser.close();}
}
test().catch(error=>{console.error(error); process.exitCode=1;}).finally(()=>server.close());
