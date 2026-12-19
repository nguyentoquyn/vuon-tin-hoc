const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();

async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const page=await browser.newPage({viewport:{width:1440,height:900}});
    const errors=[];
    page.setDefaultTimeout(10000);
    page.on("pageerror",error=>errors.push(error.message));
    page.on("dialog",async dialog=>dialog.accept());
    const button=name=>page.getByRole("button",{name,exact:true});
    const draft=()=>page.evaluate(()=>localStorage.getItem("vt-class-plan-1"));
    const slides=page.locator(".plan-slides[open]");
    const time=slides.locator(".ps-time");
    async function layouts(label){
      for(const width of [360,820,1440]){
        await page.setViewportSize({width,height:900});
        await page.evaluate(()=>document.fonts.ready);
        const overflow=await page.evaluate(()=>{
          const stage=document.querySelector(".ps-stage");
          return Math.max(document.documentElement.scrollWidth-innerWidth,stage?stage.scrollWidth-stage.clientWidth:0);
        });
        assert(overflow<=0,label+" overflows by "+overflow+" at "+width);
        if(process.env.TEACHER_SHOT)await page.screenshot({path:process.env.TEMP+"/teacher08-"+label+"-"+width+".png"});
      }
    }
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(origin+"/tiet-hoc/?mau=tin-7-15");
    await button("Dùng mẫu 45 phút").click();
    await page.getByText(/Phiếu cuối tiết · 3\/10/).waitFor();
    const saved=await draft();
    const plan=new URLSearchParams(saved.slice(4));
    const steps=plan.getAll("buoc");
    assert.equal(steps.length,4);
    assert.equal(plan.getAll("cau").length,3);
    const minutes=steps.map(s=>Number(s.split(".").at(-1)));
    assert.equal(minutes.reduce((a,b)=>a+b,0),45);
    await layouts("desk");
    await button("Trình chiếu").click();
    const jump=slides.locator("header select");
    await jump.selectOption("4");
    await slides.locator(".ps-choices").waitFor();
    await button("Hiện đáp án").click();
    await jump.selectOption("5");
    assert.equal(await slides.locator(".ps-why").count(),0);
    await jump.selectOption("0");
    await slides.waitFor();
    const start=await time.innerText();
    assert.equal(start,String(minutes[0]).padStart(2,"0")+":00");
    await layouts("activity");
    await button("Bắt đầu").click();
    await page.waitForFunction(initial=>document.querySelector(".ps-time").textContent!==initial,start);
    await button("Tạm dừng").click();
    const paused=await time.innerText();
    await page.keyboard.press("ArrowRight");
    await slides.getByText("2 / 7",{exact:true}).waitFor();
    await page.keyboard.press("ArrowLeft");
    assert.equal(await time.innerText(),paused);
    await button("Đặt lại").click();
    assert.equal(await time.innerText(),start);
    for(let n=0;n<4;n++)await button("Tiếp →").click();
    await slides.locator(".ps-choices").waitFor();
    for(let n=0;n<3;n++){
      assert.equal(await slides.locator(".ps-choices li").count(),4);
      assert.equal(await slides.locator(".ps-why").count(),0);
      await button("Hiện đáp án").click();
      await slides.locator(".ps-why").waitFor();
      assert.equal(await slides.locator('[data-correct="true"]').count(),1);
      if(n===0)await layouts("quiz");
      if(n<2)await button("Tiếp →").click();
    }
    await page.keyboard.press("Escape");
    await slides.waitFor({state:"hidden"});
    await page.reload();
    await page.getByText(/Phiếu cuối tiết · 3\/10/).waitFor();
    assert.equal(await draft(),saved);
    const search=page.getByLabel("Tìm câu hỏi");
    await search.fill("tọa độ x");
    await page.locator(".as-question").filter({hasText:"tọa độ x"}).first().waitFor();
    await search.fill("zzzzzzzzzzz");
    await page.locator(".as-question").first().waitFor({state:"hidden"});
    assert.equal(await draft(),saved);
    await page.goto(origin+"/tiet-hoc/"+saved);
    await page.locator(".pupil fieldset").first().waitFor();
    assert.equal(await page.locator(".pupil fieldset").count(),3);
    assert.equal(await page.locator(".planner ol li").count(),4);
    assert.equal(await page.locator(".template-shelf").count(),0);
    assert.equal(await draft(),saved);
    await page.goto(origin+"/chuong-trinh/sgk/#lop=7&sach=tin-7&bai=15");
    await page.getByRole("link",{name:/Soạn tiết 45 phút/}).click();
    await page.locator(".template-shelf").waitFor();
    assert.equal(await page.getByLabel("Bài của tiết mẫu").inputValue(),"tin-7-15");
    assert.equal(await draft(),saved);
    assert.deepEqual(errors,[]);
    console.log("PASS offline teacher preset, 45 minutes, slides, timer, quiz reveal, reload, search, responsive");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
