// Run after npm run build with node scripts/drag-qa/pin-cards.cjs.
const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();

async function verify(browser,origin,width){
  const context=await browser.newContext({
    viewport:{width,height:width===820?1100:850},
    isMobile:width<900,hasTouch:width<900,
    locale:"vi-VN",timezoneId:"Asia/Ho_Chi_Minh",
  });
  try{
    const page=await context.newPage();
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(12000);
    const day=Date.UTC(2026,11,15)/86400000;
    await page.clock.setFixedTime(new Date("2026-12-15T12:00:00+07:00"));
    const path="/bai-hoc/tim-kiem/";
    const quote="so sánh từng giá trị với số cần tìm";
    const note="Cần thử khi dãy rỗng.";
    const id="qa-highlight";
    const anchor="vt-mark-"+id;
    await page.goto(origin+path);
    await page.waitForFunction(()=>navigator.serviceWorker.controller,null,{timeout:30000});
    await page.getByRole("button",{name:"Lưu ngoại tuyến",exact:true}).click();
    await page.locator(".offline-copy[data-saved]").waitFor({timeout:35000});
    // Use the actual paragraph offsets so a link to a stale mark cannot pass.
    const seed=await page.evaluate(({quote,note,id,path})=>{
      const article=document.querySelector('.prose[data-kind="bai-hoc"]');
      const blocks=[...article.querySelectorAll(":scope > p, :scope > :is(ol,ul,blockquote) :is(p,li), :scope > table :is(td,th)")];
      const block=blocks.findIndex(p=>p.tagName==="P" && p.textContent.includes(quote));
      if(block<0)throw Error("Thiếu trích đoạn bài Tìm kiếm");
      const start=blocks[block].textContent.indexOf(quote);
      let h=blocks[block].previousElementSibling;
      while(h && h.tagName!=="H2")h=h.previousElementSibling;
      const raw=JSON.stringify([{path,quote,note,id,block,start,end:start+quote.length,
        label:h?.textContent.trim()||"Đầu bài",section:h?.id||"",
        title:document.querySelector("h1[data-grade]").textContent.trim(),color:"sky",bold:true}]);
      localStorage.setItem("vt-reading-pins-v1",raw);
      return raw;
    },{quote,note,id,path});
    await context.setOffline(true);
    const response=await page.goto(origin+"/ngoai-tuyen/");
    assert(response.ok() && response.fromServiceWorker());
    assert.equal(await page.evaluate(()=>navigator.onLine),false);
    const pins=page.locator("#reading-pins");
    const open=pins.locator("[data-create-card]");
    const editor=page.locator("#pin-card-editor");
    const deck=page.locator("#recall-deck");
    const stored=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("vt-recall-1")||"[]"));
    const question="Tìm kiếm tuần tự hoạt động thế nào?";
    const answer="Ta "+quote+". <b>Ghi nhớ</b>";
    async function expand(){
      await pins.waitFor();
      if(await pins.getAttribute("open")===null)await pins.locator("summary").click();
    }
    async function submit(){
      await open.click();
      const front=editor.locator("textarea[name=question]");
      const back=editor.locator("textarea[name=answer]");
      assert((await front.inputValue()).trim() || (await back.inputValue()).trim());
      await front.fill(question);
      await back.fill(answer);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await editor.locator("button[type=submit]").click();
    }
    await expand();
    await submit();
    const created=await stored();
    assert.equal(created.length,1);
    assert.equal(created[0].origin,anchor);
    assert.equal(created[0].question,question);
    assert.equal(created[0].answer,answer);
    assert.equal(created[0].schedule.due,day);
    if(await editor.isVisible())await page.keyboard.press("Escape");
    const daily=deck.locator("[data-daily]");
    await daily.click();
    assert.equal(await deck.locator("h3").innerText(),question);
    const source=deck.locator("[data-card] a");
    assert.equal(await source.evaluate(a=>a.href),origin+path+"#"+anchor);
    await deck.locator("[data-flip]").click();
    assert.equal(await deck.locator("[data-answer]").innerText(),answer);
    assert.equal(await deck.locator("[data-answer] b").count(),0);
    await deck.locator("[data-know]").click();
    const reviewed=await stored();
    assert.equal(reviewed.length,1);
    assert.deepEqual(reviewed[0].reviews,[day]);
    assert.equal(reviewed[0].schedule.due,day+1);
    assert.equal(reviewed[0].origin,anchor);
    await page.reload();
    await expand();
    assert.deepEqual(await stored(),reviewed);
    assert(await open.isDisabled(),"Đã có thẻ cho đoạn này, cần ngăn tạo trùng");
    assert.deepEqual(await stored(),reviewed,"Tạo trùng không được đặt lại lịch ôn");
    assert.equal(await page.evaluate(()=>localStorage.getItem("vt-reading-pins-v1")),seed);
    await page.clock.setFixedTime(new Date("2026-12-16T12:00:00+07:00"));
    await page.reload();
    await daily.click();
    await source.click();
    await page.waitForURL(origin+path+"#"+anchor);
    assert.equal(await page.locator("#"+anchor).textContent(),quote);
    assert.deepEqual(errors,[]);
    console.log(width,"PASS tạo thẻ từ ghi chú, ôn ngoại tuyến, giữ lịch và mở lại đoạn gốc");
  }finally{await context.close()}
}

async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    for(const width of [360,820,1440])await verify(browser,origin,width);
  }finally{await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1}).finally(()=>server.close());
