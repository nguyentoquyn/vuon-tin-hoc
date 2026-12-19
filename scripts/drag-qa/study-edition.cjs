const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const topics = require("../../src/data/badgeTopics.json");
const server = require("./static08.cjs")();

server.listen(0,"127.0.0.1",async()=>{
  const browser = await chromium.launch({channel:"chrome"});
  const base = "http://127.0.0.1:"+server.address().port;
  try {
    for(const width of [320,360,820,1440]) {
      const context = await browser.newContext({
        viewport:{width,height:850}, hasTouch:width<900,
        reducedMotion:"reduce", serviceWorkers:"block",
      });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror",e=>errors.push(e.message));
      page.setDefaultTimeout(8000);
      const fit = async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),page.url());
      const study=base+"/goc-hoc-tap/";
      await page.goto(study);
      if(width===360||width===1440) await page.locator(".theme-toggle").first().click();
      await page.locator(".first-card").waitFor();
      await fit();
      await page.evaluate(ids=>{
        const date=new Date();
        const day=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000;
        localStorage.setItem("vt-garden-water",[day-6,day-2,day].join(","));
        for(const id of ids)localStorage.setItem("vt-path:lesson:"+id,"done");
        localStorage.setItem("vt-recall-1",JSON.stringify([{
          title:"Tìm kiếm",slug:"tim-kiem",origin:"vi-du",question:"Ghi chú riêng tư",answer:"Đã sắp xếp",reviews:[1-day]
        }]));
      },topics[0].lessons.slice(0,2));
      await page.reload();
      const question=page.locator("[data-next-question]");
      await question.waitFor();
      assert(!(await question.innerText()).includes("riêng tư"));
      assert(await page.locator(".first-card").isHidden());
      assert.match(await page.locator("[data-unlocked]").innerText(),/1\/8/);
      assert.match(await page.locator("[data-watering]").innerText(),/đã tưới/);
      assert(await page.evaluate(()=>{
        const left=document.querySelector(".invite p").getBoundingClientRect().left;
        return [...document.querySelectorAll(".desk-bip > *")].every(el=>el.getBoundingClientRect().right<=left);
      }),"Bíp overlaps the invitation");
      await fit();
      await page.locator(".invite a").press("Enter");
      const card=page.locator("#recall-deck [data-card] h3");
      await card.waitFor();
      assert.equal(await card.textContent(),"Ghi chú riêng tư");
      assert(await card.evaluate(n=>n===document.activeElement));
      await fit();
      await page.locator('a[href="/#vuon-cay"]').first().click();
      await page.locator("#vuon-cay").waitFor();
      assert.equal(await page.locator("#vuon-cay [data-wet]").count(),3);
      assert.equal(await page.locator("#vuon-cay [data-open]").count(),3);
      await fit();
      await page.locator(".badge-link").click();
      const next=page.locator("#huy-hieu .pursue");
      await next.waitFor();
      assert.equal(await next.getAttribute("href"),base+"/bai-hoc/"+topics[0].lessons[2]+"/");
      assert.equal(await page.locator("#huy-hieu-0 [data-full]").count(),2);
      await fit();
      assert.deepEqual(errors,[]);
      console.log(width,"study, private prompt, garden and next badge PASS");
      await context.close();
    }
  } finally {await browser.close();server.close()}
});
