const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const page=await browser.newPage({viewport:{width:360,height:820},hasTouch:true,isMobile:true});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(6500);
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const go=slug=>page.goto(origin+"/bai-hoc/"+slug+"/");
    const slugs=["a6-g10-for-tich-luy-vong-lap","sql-lien-ket-bang","tim-kiem","tham-lam-doi-tien",
      "kiem-thu-ba-dieu-kien","phan-tich-du-lieu-csv","javascript-abortcontroller-huy-fetch-cu",
      "a6-g10-am-thanh-hinh-anh-so-kiem-thu","so-do-khoi-vong-lap"];
    for(const slug of slugs){await go(slug);await page.locator("#thu-cung-bip").waitFor()}
    await page.context().setOffline(true);
    const l=s=>page.locator(s);
    for(const [i,slug] of slugs.entries()){
      console.log(slug);
      await go(slug);
      await l("#thu-cung-bip").waitFor();
      for(const width of [320,768,1366,360]){
        await page.setViewportSize({width,height:820});
        assert(await l("#thu-cung-bip").evaluate(e=>e.scrollWidth<=e.clientWidth+1),"overflow "+width);
      }
      if(i===0){
        await l(".ip-mini input[type=number]").fill("30");
        await l(".ip-mini button").click();
        await l('.ip-feedback[data-ok=true]').waitFor();
        assert.deepEqual(await l(".ip-rail b").allTextContents(),["2","6","12","20","30"]);
        await l(".mini-head button").click();
        assert.equal(await l(".ip-mini input[type=number]").inputValue(),"");
      }else if(i===1){
        await l(".ia-board").evaluate(el=>el.scrollIntoView({block:"center"}));
        const chips=l(".ia-chip"),slots=l(".ia-slot");
        await chips.nth(2).dragTo(slots.first());
        assert(await slots.first().isDisabled());
        await chips.first().tap();await slots.nth(1).tap();
        await chips.nth(1).press("Enter");await slots.nth(2).press("Enter");
        await l(".ia-note[data-state=done]").waitFor();
        assert.deepEqual(await chips.evaluateAll(nodes=>nodes.map(n=>n.style.order)),["1","2","0"]);
      }else if(i===2){
        await l(".ial-options").getByText("34",{exact:true}).click();
        await l(".ial-feedback[data-correct=true]").waitFor();
      }else if(i===3){
        await l(".ial-range").press("ArrowRight");
        await l(".ial-feedback[data-correct=true]").waitFor();
      }else if(i===4){
        await l(".mini-actions button").nth(2).click();
        assert.equal(await l(".mini-actions output").innerText(),"Y = 0");
      }else if(i===5){
        await l(".mini-graph button").first().click();
        assert.match(await l(".mini-stats").innerText(),/Trung bình 9/);
      }else if(i===6){
        await l("#mini-term").fill("abortcontroller");
        await l("#mini-term").press("Enter");
        assert.equal(await l(".mini-quote b").textContent(),"AbortController");
      }else if(i===7){
        await l("#mini-draft").fill("Độ phân giải phụ thuộc vào kích thước in.");
        await l('[aria-controls="mini-solution"]').click();
        await l("#mini-solution").waitFor();
      }else assert.equal(await l(".mini-lesson").count(),2);
      if(process.env.INLINE_SHOT)await l("#thu-cung-bip").screenshot({path:process.env.TEMP+"/inline-"+i+".png"});
    }
    assert.deepEqual(errors,[]);
    console.log("PASS offline, responsive inline practice, reset, pointer drag, touch and keyboard");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
