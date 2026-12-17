const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();

async function run(){
  const {bipPoses}=await import("../../src/lib/bip.ts");
  const {dailyPuzzles,localDay}=await import("../../src/lib/dailyPuzzle.ts");
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const page=await browser.newPage({viewport:{width:390,height:844}});
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(8000);
    await page.addInitScript(()=>{
      Object.defineProperty(navigator,"hardwareConcurrency",{value:8});
      Object.defineProperty(navigator,"deviceMemory",{value:8});
    });
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.goto(origin+"/bai-hoc/tim-kiem/");
    await page.locator(".mini-head .vt-bip").first().waitFor();
    await page.context().setOffline(true);
    await page.goto(origin+"/");
    const panel=page.locator("#bip-do-ban");
    const actor=panel.locator(".vt-bip");
    const pose=()=>actor.getAttribute("data-pose");
    await panel.scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>!document.querySelector("#bip-do-ban .vt-bip").hasAttribute("data-paused"));
    const puzzles=dailyPuzzles(localDay(new Date()));
    const tiles=panel.locator(".tiles button");
    await tiles.first().click();
    assert.equal(await pose(),"miss");
    await tiles.first().click();
    assert.equal(await pose(),"encourage");
    for(let i=0;i<3;i++){
      await tiles.nth(puzzles[i].answers[0]).click();
      assert.equal(await pose(),["celebrate","correct","streak"][i]);
      await panel.locator("footer button").first().click();
    }
    assert.equal(await pose(),"finish");
    const garden=page.locator("#vuon-cay");
    await garden.locator(".actions button").click();
    await garden.locator('[data-pose="water"]').waitFor();
    await garden.locator('[data-pose="grow"]').waitFor();
    await garden.locator(".friend").click();
    await garden.locator('[data-pose="curious"]').waitFor();
    await page.setViewportSize({width:1200,height:940});
    const labels=["Thư giãn","Vẫy chào","Đón bạn","Quan sát","Suy nghĩ","Tò mò","Gợi ý","Chỉ dẫn","Đọc bài","Gõ mã","Chạy mã","Chờ kết quả","Tìm lỗi","Ngạc nhiên","Chưa đúng","Động viên","Chính xác","Chuỗi đúng","Hoàn thành","Huy hiệu","Tưới cây","Nảy mầm","Ngủ gật","Thức giấc","Kéo thẻ","Đặt thẻ","Bước đi","Tập trung","Ôn tập","Ăn mừng"];
    await page.evaluate(({bipPoses,labels})=>{
      const original=document.querySelector(".friend .vt-bip");
      const board=document.createElement("div");
      board.id="bip-preview";
      board.style.cssText="display:grid;grid-template-columns:repeat(6,1fr);padding:28px;gap:12px;background:var(--canvas);color:var(--ink);text-align:center;font-weight:700";
      for(const [i,pose] of bipPoses.entries()){
        const tile=document.createElement("div"),copy=original.cloneNode(true);
        tile.style.cssText="border:1px solid var(--line);border-radius:22px;background:var(--paper);padding:10px";
        copy.dataset.pose=pose;
        copy.style.setProperty("--bip-size","122px");
        tile.append(copy,document.createElement("br"),labels[i]);
        board.append(tile);
      }
      document.body.replaceChildren(board);
      window.scrollTo(0,0);
    },{bipPoses,labels});
    const inspect=()=>page.locator("#bip-preview .vt-bip").evaluateAll(nodes=>nodes.map(n=>({
      pose:n.dataset.pose,count:n.getAnimations({subtree:true}).filter(a=>a.animationName?.startsWith("bip-")).length,
      faces:Array.from(n.querySelectorAll(".bip-display > g")).filter(g=>getComputedStyle(g).display!=="none").length
    })));
    for(const row of await inspect()){
      assert.equal(row.faces,1,row.pose);
      assert(row.count>0,row.pose);
    }
    await page.emulateMedia({reducedMotion:"reduce"});
    for(const row of await inspect())assert(row.faces===1&&row.count===0,row.pose);
    if(process.env.BIP_SHOT)await page.locator("#bip-preview").screenshot({path:process.env.TEMP+"/bip02.png"});
    await page.evaluate(()=>document.documentElement.setAttribute("data-lite",""));
    await page.emulateMedia({reducedMotion:"no-preference"});
    for(const row of await inspect())assert(row.faces===1&&row.count===0,row.pose);
    assert.deepEqual(errors,[]);
    console.log("PASS 30 poses, normal/reduced/lite, daily streak, retries and watering offline");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
