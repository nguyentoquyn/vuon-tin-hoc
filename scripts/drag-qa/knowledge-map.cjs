const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const server = require("./static08.cjs")();

async function run() {
  const { questions, placementKey, evaluate } = await import("../../src/lib/placement.ts");
  const { nodes } = await import("../../src/lib/knowledgeNodes.ts");
  const answers = questions.map((q,i) => i >= 3 && i < 6 ? "?" : q.answer);
  assert.deepEqual(evaluate(answers).map(s => s.score), [3,0,3,3,3]);
  await new Promise(resolve => server.listen(0,"127.0.0.1",resolve));
  const origin = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({channel:"chrome"});
  try {
    const page = await browser.newPage({viewport:{width:360,height:850}});
    page.setDefaultTimeout(12000);
    await page.goto(origin + "/");
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await page.evaluate(({placementKey,answers,slug}) => {
      localStorage.setItem(placementKey,JSON.stringify(answers));
      localStorage.setItem("vt-path:lesson:" + slug,"done");
    }, {placementKey,answers,slug:nodes[0].slug});
    await page.context().setOffline(true);
    const node = i => page.locator('.km-node[data-id="' + nodes[i].id + '"]');
    const fits = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    for (const width of [320,360,820,1440]) {
      await page.setViewportSize({width,height:850});
      const response = await page.goto(origin + "/ban-do/");
      assert(response.ok() && response.fromServiceWorker());
      await page.locator('.km-node[aria-pressed=true][data-id="' + nodes[1].id + '"]').waitFor();
      assert(await page.locator("button.km-node[data-id]").count() >= 20);
      assert(await fits(), "Page overflow at " + width);
      await node(1).focus();
      await page.keyboard.press("ArrowLeft");
      assert.equal(await page.locator(".km-node:focus").getAttribute("data-id"),"print");
      assert.equal(await node(1).getAttribute("aria-pressed"),"true");
      await page.keyboard.press("Enter");
      await page.locator('.km-node[data-id="print"][aria-pressed=true]').waitFor();
      await page.keyboard.press("ArrowRight");
      await page.keyboard.press("ArrowDown");
      assert(await node(2).evaluate(el=>el===document.activeElement));
      await page.keyboard.press("Tab");
      assert.equal(await page.locator(".km-node:focus").count(),0);
      await node(2).click();
      await page.locator('.km-detail a[href="/bai-hoc/' + nodes[2].slug + '/"]').waitFor();
      assert.equal(await node(2).getAttribute("aria-pressed"),"true");
      const before = await page.locator(".km-world").evaluate(el => el.getBoundingClientRect().width);
      await page.getByRole("button",{name:"Phóng to",exact:true}).click();
      await page.waitForFunction(w => document.querySelector(".km-world").getBoundingClientRect().width > w, before);
      assert(await fits(), "Page overflow after zoom at " + width);
      console.log(width,"PASS offline knowledge map, placement, selection, lesson and zoom");
    }
    await page.goto(origin+"/danh-gia/");
    await page.evaluate(key=>localStorage.removeItem(key),placementKey);
    await page.reload();
    await page.getByRole("link",{name:/Bỏ qua đánh giá/}).click();
    const goal=page.locator(".km-goal select");
    await goal.selectOption(nodes[1].id);
    await node(1).focus();
    const beforeScroll=await page.locator(".km-view").evaluate(n=>n.scrollTop);
    await page.evaluate(slug=>{
      localStorage.setItem("vt-path:lesson:"+slug,"done");
      window.dispatchEvent(new Event("storage"));
    },nodes[1].slug);
    await page.getByText("Đã đạt mục tiêu.",{exact:false}).first().waitFor();
    assert.equal(await page.locator(".km-node[data-next=true]").count(),0);
    assert(await node(1).evaluate(n=>n===document.activeElement));
    assert.equal(await page.locator(".km-view").evaluate(n=>n.scrollTop),beforeScroll);
    await goal.selectOption("bfs");
    await page.reload();
    await page.locator(".km-world path.next").first().waitFor({state:"attached"});
    assert.equal(await goal.inputValue(),"bfs");
    await page.getByRole("button",{name:"Danh sách",exact:true}).click();
    const list=page.locator(".km-list button");
    assert.equal(await list.count(),nodes.length);
    await list.last().click();
    assert.equal(await list.last().getAttribute("aria-pressed"),"true");
    assert.equal(await page.locator(".km-meter progress").getAttribute("value"),"2");
    console.log("PASS skip, completion, focus, offline goal and list");
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode=1; }).finally(() => server.close());
