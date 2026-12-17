const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const page=await browser.newPage({viewport:{width:1120,height:810}});
    page.setDefaultTimeout(8500);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    const button=name=>page.getByRole("button",{name}).first();
    async function layout(name){
      await page.evaluate(()=>document.fonts.ready);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name);
      if(process.env.GRAD_SHOT)await page.screenshot({path:process.env.TEMP+"/grad-"+name+".png"});
    }
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(origin+"/tot-nghiep/");
    await page.waitForSelector(".grad .primary:enabled");
    await layout("entry");
    await button("Tự do").click();
    await button("Bắt đầu làm bài").click();
    await page.locator(".g-options button").nth(2).click();
    await button("Câu II · 3,").click();
    await button("Đúng").click();
    await button("Đánh dấu").click();
    await page.reload();
    await page.waitForSelector(".g-statement button[aria-pressed=true]");
    assert.equal(await page.locator(".g-grid sup").count(),1);
    assert.equal(await page.locator(".g-meter progress").getAttribute("value"),"2");
    await layout("ict");
    await page.setViewportSize({width:320,height:720});
    await layout("phone");
    await button("Nộp bài").click();
    await button("Xác nhận nộp").click();
    await page.waitForSelector(".gr-ring");
    assert.equal(await page.locator(".gr-question").count(),27);
    await button("Tất cả (28)").click();
    assert.equal(await page.locator(".gr-question").count(),28);
    await layout("review");
    await page.locator(".gr-topic").first().click();
    await button("Bỏ lọc chủ đề").waitFor();
    assert(await page.locator(".gr-question").count()<28);
    await button("Bỏ lọc chủ đề").click();
    await button("Về kho đề").click();
    await page.setViewportSize({width:768,height:900});
    await button("Khoa học máy tính").click();
    await button("50 phút").click();
    await button("Bắt đầu làm bài").click();
    await button("Câu II · 5,").click();
    await page.locator(".g-statement").first().waitFor();
    await layout("cs");
    await page.evaluate(()=>{
      const key="vt-graduation-v1",data=JSON.parse(localStorage.getItem(key));
      data.active.start-=51*60000;
      localStorage.setItem(key,JSON.stringify(data));
    });
    await page.reload();
    await page.getByText("Đã tự nộp khi hết giờ.").waitFor();
    await button("Về kho đề").click();
    assert.equal(await page.locator(".grad section .g-options button").count(),2);
    await page.locator(".theme-toggle").first().click();
    const {papers}=await import("../../src/data/graduation/index.ts");
    await button("Luyện chuyên đề").click();
    await button("Lập trình và thuật toán").click();
    await button("Khoa học máy tính").click();
    await button("Bắt đầu làm bài").click();
    await page.locator(".g-grid").first().waitFor();
    const readRun=()=>page.evaluate(()=>JSON.parse(localStorage.getItem("vt-graduation-v1")).active);
    const drill=await readRun();
    assert.equal(drill.id,"topic");
    assert.equal(drill.refs.length,10);
    const ref=drill.refs[0];
    await page.locator(".g-options button").nth((papers[Math.floor(ref/30)].mc[ref%30].answer+1)%4).click();
    await page.reload();
    await page.locator(".g-ask").waitFor();
    assert.deepEqual((await readRun()).refs,drill.refs);
    await button("Nộp bài").click();
    await button("Xác nhận nộp").click();
    await button("Luyện Lập trình và thuật toán").waitFor();
    await button("Về kho đề").click();
    await button("Bíp chọn theo lỗi").click();
    await layout("personal");
    await button("Bắt đầu làm bài").click();
    await page.locator(".g-ask").waitFor();
    const custom=await readRun();
    assert.equal(custom.id,"adaptive");
    assert(custom.refs.includes(ref));
    await page.reload();
    await page.locator(".g-ask").waitFor();
    assert.deepEqual(await readRun(),custom);
    await button("Nộp bài").click();
    await button("Xác nhận nộp").click();
    await button("Về kho đề").click();
    await button("Kho 50 đề").click();
    for(const [i,p] of papers.entries())for(const branch of ["ict","cs"]){
      if(!process.env.ALL_PAPERS&&![0,1,2,3,49].includes(i))continue;
      await page.locator(".g-pages button").nth(Math.floor(i/10)).click();
      await page.locator(".g-numbers button").nth(i%10).click();
      await page.locator(".g-pair button").nth(Number(branch==="cs")).click();
      await button("Bắt đầu làm bài").click();
      await page.locator(".g-grid").first().waitFor();
      await page.evaluate(async questions=>{
        const click=async el=>{el.click();await Promise.resolve()};
        for(const [index,q] of questions.entries()){
          await click(document.querySelectorAll(".g-grid button")[index]);
          if(q.options)await click(document.querySelectorAll(".g-options button")[q.answer]);
          else for(const [j,item] of q.items.entries())
            await click(document.querySelectorAll(".g-statement button")[2*j+Number(!item.answer)]);
        }
      },[...p.mc,...p.common,...p[branch]]);
      await button("Nộp bài").click();
      await button("Xác nhận nộp").click();
      assert.equal(await page.locator(".gr-ring strong").innerText(),"10,00");
      assert.equal(await page.locator(".gr-question").count(),28);
      await layout("full-"+p.id+branch);
      await button("Về kho đề").click();
    }
    assert.deepEqual(errors,[]);
    console.log("PASS offline ICT, CS, history, reload, expiry, review, responsive");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
