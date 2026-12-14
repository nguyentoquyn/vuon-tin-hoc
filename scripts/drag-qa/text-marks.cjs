// Run with node scripts/drag-qa/text-marks.cjs after npm run build.
const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();

async function verify(browser,origin,width){
  const mobile=width<900;
  const page=await browser.newPage({viewport:{width,height:850},isMobile:mobile,hasTouch:mobile});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.setDefaultTimeout(12000);
  try{
    const path="/bai-hoc/tim-kiem/";
    await page.goto(origin+path);
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await page.getByRole("button",{name:"Lưu ngoại tuyến",exact:true}).click();
    await page.locator(".offline-copy[data-saved]").waitFor({timeout:35000});
    const quote="so sánh từng giá trị với số cần tìm";
    const paragraph=page.locator('.prose[data-kind="bai-hoc"] > p').filter({hasText:quote}).first();
    await paragraph.scrollIntoViewIfNeeded();
    const before=await paragraph.textContent();
    await paragraph.evaluate((p,quote)=>{
      const text=p.firstChild;
      const i=text.textContent.indexOf(quote);
      if(i<0)throw Error("Không tìm thấy đoạn văn mẫu");
      const range=document.createRange();
      range.setStart(text,i);
      range.setEnd(text,i+quote.length);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    },quote);
    const annotate=page.locator("[data-annotate]");
    if(mobile)await annotate.tap();
    else await annotate.click();
    const editor=page.locator("#mark-editor");
    const note="Đánh dấu để ôn kỹ <b>đoạn này</b>";
    await editor.locator("textarea").fill(note);
    const bold=editor.locator('input[type="checkbox"]');
    async function choose(input){
      const label=input.locator("xpath=ancestor::label[1]");
      if(await label.count())await label.click();
      else await input.check();
      assert(await input.isChecked());
    }
    if(!await bold.isChecked())await choose(bold);
    const colors=editor.locator('input[type="radio"]');
    assert(await colors.count()>=2);
    const chosen=colors.nth(1);
    await choose(chosen);
    const color=await chosen.inputValue();
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await editor.locator('[data-save-card]').click();
    const card=page.locator("#pin-card-editor");
    await card.waitFor();
    const back=card.locator("textarea[name=answer]");
    assert((await back.inputValue()).includes(quote));
    assert((await back.inputValue()).includes(note));
    await card.locator("[data-preview]").click();
    await card.locator("[data-flip-preview]").click();
    assert((await card.locator(".face p").innerText()).includes(quote));
    await card.locator('button[type="submit"]').click();
    await card.locator("[data-success]").waitFor();
    await card.locator("[data-close]").click();
    const mark=paragraph.locator('mark[data-mark][data-bold="true"]');
    async function checkMark(){
      assert.equal(await mark.textContent(),quote);
      assert.equal(await mark.getAttribute("data-color"),color);
      assert.equal(await paragraph.textContent(),before);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    }
    await checkMark();
    const hash="#vt-mark-"+await mark.getAttribute("data-mark");
    assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("vt-recall-1"))[0].origin),hash.slice(1));
    await page.reload();
    await checkMark();
    const pins=page.locator("#reading-pins");
    const search=pins.locator('input[type="search"]');
    const link=pins.locator('a[href$="'+hash+'"]');
    for(const route of ["/thu-vien/","/ngoai-tuyen/"]){
      if(route==="/ngoai-tuyen/")await page.context().setOffline(true);
      const response=await page.goto(origin+route);
      if(route==="/ngoai-tuyen/")assert(response.fromServiceWorker());
      if(await pins.getAttribute("open")===null)await pins.locator("summary").click();
      await search.fill("zzznoresult");
      await link.waitFor({state:"hidden"});
      await search.fill("danh dau de on ky");
      await link.waitFor();
      assert((await pins.innerText()).includes(note));
      assert.equal(await pins.locator("b").filter({hasText:"đoạn này"}).count(),0);
      await search.fill("so sanh tung gia tri");
      await link.waitFor();
    }
    assert.equal(await page.evaluate(()=>navigator.onLine),false);
    await link.click();
    await page.waitForURL(origin+path+hash);
    await checkMark();
    await page.waitForFunction(()=>{
      const rect=document.querySelector("mark[data-mark]")?.getBoundingClientRect();
      return rect && rect.top<innerHeight && rect.bottom>0;
    });
    assert.deepEqual(errors,[]);
    console.log(width,"PASS tô màu, in đậm, tìm ghi chú và mở lại đoạn văn ngoại tuyến");
  }finally{await page.close()}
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
