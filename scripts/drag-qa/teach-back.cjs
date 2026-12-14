// Run against a production build with node scripts/drag-qa/teach-back.cjs.
const assert = require("node:assert/strict");
const { chromium } = require("playwright-core");
const host = require("./static08.cjs");

async function verify(browser, origin, width) {
  const context = await browser.newContext({
    viewport: {width, height:width===820 ? 1100 : 850},
    isMobile:width<1000, hasTouch:width<1000,
    locale:"vi-VN", timezoneId:"Asia/Ho_Chi_Minh",
  });
  try {
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", error=>errors.push(error.message));
    page.setDefaultTimeout(12000);
    await page.goto(origin+"/");
    await page.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:30000});
    const answer = "BFS dùng hàng đợi để duyệt các đỉnh theo từng lớp.";
    const seed = JSON.stringify([{
      slug:"duyet-do-thi-bfs-dfs", title:"Duyệt đồ thị", topic:"Đồ thị",
      question:"BFS dùng cấu trúc nào và duyệt các đỉnh theo thứ tự nào?", answer,
    }]);
    await page.evaluate(value=>localStorage.setItem("vt-recall-1",value),seed);
    await context.setOffline(true);
    const response = await page.reload();
    assert(response.ok() && response.fromServiceWorker());
    assert.equal(await page.evaluate(()=>navigator.onLine),false);

    const deck = page.locator("#recall-deck");
    const draft = deck.locator("[data-teach] textarea");
    const assess = deck.locator("[data-assess]");
    const feedback = deck.locator("[data-teach] [data-feedback]");
    const solution = deck.locator("[data-answer]");
    const stored = ()=>page.evaluate(()=>localStorage.getItem("vt-recall-1"));
    async function checkFeedback(value) {
      await feedback.waitFor();
      const text = (await feedback.innerText()).trim();
      assert(text && !text.includes(answer),"Bíp cần gợi ý trước khi lật thẻ");
      assert(await draft.isEditable());
      assert.equal(await draft.inputValue(),value);
      assert(await solution.isHidden());
      assert(await deck.locator("[data-know]").isHidden());
      assert.equal(await stored(),seed);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    async function checkCleared() {
      assert(await feedback.isHidden() || !(await feedback.innerText()).trim(),
        "Phản hồi cũ vẫn còn khi câu trả lời đã thay đổi");
    }

    await deck.locator("[data-start]").click();
    const partial = "BFS dùng hàng đợi";
    assert(await assess.isDisabled());
    await draft.fill("BFS dùng ngăn xếp");
    await assess.click();
    await feedback.locator('[data-teach-feedback="conflict"]').waitFor();
    await draft.fill(partial);
    await assess.click();
    await checkFeedback(partial);
    assert.match(await feedback.locator("[data-missing]").innerText(),/Duyệt theo lớp/);
    assert.match(await feedback.locator("[data-matched]").innerText(),/Hàng đợi/);
    await deck.getByRole("button",{name:"Sửa câu trả lời"}).click();
    assert(await draft.evaluate(el=>el===document.activeElement));

    const complete = "BFS dùng hàng đợi và duyệt theo từng lớp.";
    await draft.fill(complete);
    await assess.press("Enter");
    await feedback.locator('[data-teach-feedback="covered"]').waitFor();
    const revised = complete+" <b data-qa-draft>Ví dụ</b>";
    await draft.fill(revised);
    await checkCleared();
    await assess.press("Enter");
    await checkFeedback(revised);
    await feedback.locator('[data-teach-feedback="uncertain"]').waitFor();
    assert.equal(await deck.locator("[data-qa-draft]").count(),0);
    await deck.locator("[data-flip]").press("Enter");
    assert.equal(await solution.innerText(),answer);
    assert.equal(await draft.inputValue(),revised);
    assert.equal(await draft.isEditable(),false);
    assert.equal(await deck.locator("[data-qa-draft]").count(),0);
    const drill=deck.locator("[data-drill]");
    await drill.locator("summary").click();
    const extra=drill.locator("textarea");
    await extra.fill("Thời gian O(V+E). Bộ nhớ O(V²).");
    await drill.locator("button").click();
    await drill.locator("[data-check=conflict]").waitFor();
    assert.equal(await drill.locator("[data-check=matched]").count(),1);
    await extra.fill("Thời gian O(V+E). Bộ nhớ O(V).");
    await drill.locator("button").press("Enter");
    assert.equal(await drill.locator("[data-check=matched]").count(),2);
    assert.equal(await stored(),seed);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await deck.locator("[data-reflect] button").press("Enter");
    assert.equal(await drill.count(),0);
    await checkCleared();
    assert.equal(await draft.inputValue(),"");
    assert(await draft.evaluate(el=>el===document.activeElement));
    assert(await solution.isHidden());
    await deck.locator("[data-stop]").click();
    assert.equal(await stored(),seed);
    assert(await page.evaluate(()=>[localStorage,sessionStorage].every(storage=>
      Object.values(storage).every(value=>!value.includes("data-qa-draft")))));
    assert.deepEqual(errors,[]);
    console.log(width,"PASS Giảng lại cho Bíp ngoại tuyến, sửa bài và thử lại bằng bàn phím");
  } finally {
    await context.close();
  }
}

async function main() {
  const server = host();
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  let browser;
  try {
    browser = await chromium.launch({channel:"chrome"});
    const origin = "http://127.0.0.1:"+server.address().port;
    for(const width of [360,820,1440]) await verify(browser,origin,width);
  } finally {
    await browser?.close();
    server.close();
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
