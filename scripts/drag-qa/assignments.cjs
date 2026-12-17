const assert=require("node:assert/strict");
const {readFile}=require("node:fs/promises");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const errors=[];
    async function offline(width){
      const page=await browser.newPage({viewport:{width,height:900}});
      page.setDefaultTimeout(10000);
      page.on("pageerror",e=>errors.push(e.message));
      await page.goto(origin+"/");
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await page.context().setOffline(true);
      return page;
    }
    const t=await offline(1440),s=await offline(360);
    await t.goto(origin+"/tiet-hoc/");
    await t.locator(".plan-card input").first().fill("Lớp 7A · Tuần 3");
    await t.locator(".plan-add").first().click();
    await t.locator(".as-question").first().click();
    await t.locator(".as-question").nth(1).click();
    await t.locator(".assign .as-main").click();
    await t.locator(".class-share canvas").waitFor();
    const url=await t.locator(".class-share input").inputValue();
    assert(url.includes("cau=sc1"));
    await t.keyboard.press("Escape");
    const [assignment]=await Promise.all([t.waitForEvent("download"),t.getByRole("button",{name:"Tải tệp giao bài",exact:true}).click()]);
    const data=await readFile(await assignment.path());
    assert.deepEqual(JSON.parse(data.toString()),{format:"vt-assignment-1",plan:new URL(url).hash});
    for(const key of new URLSearchParams(new URL(url).hash.slice(4)).keys())assert(["ten","buoc","cau"].includes(key));
    const pupil=await offline(390);
    await pupil.goto(origin+"/tiet-hoc/");
    await pupil.getByRole("button",{name:"Mở tệp của thầy cô"}).click();
    const picker=pupil.getByLabel("Mở tệp giao bài");
    await picker.setInputFiles({name:"bad.json",mimeType:"application/json",buffer:Buffer.from("{")});
    await pupil.locator(".as-preview [role=alert]").waitFor();
    await picker.setInputFiles({name:"assignment.json",mimeType:"application/json",buffer:data});
    await pupil.locator(".pupil").waitFor();
    assert.equal(pupil.url(),url);
    await pupil.context().close();
    await s.goto(url);
    await s.getByLabel("Mã học sinh").fill("HS01");
    await s.locator(".pupil input[type=checkbox]").first().check();
    await s.locator(".pupil fieldset").first().getByText("25",{exact:true}).click();
    await s.locator(".pupil fieldset").nth(1).locator("input").first().check();
    await s.locator(".pupil .as-main").click();
    await s.getByText("Đúng 1/2 câu").waitFor();
    assert(!s.url().includes("HS01"));
    const [file]=await Promise.all([s.waitForEvent("download"),s.getByRole("button",{name:"Tải bài nộp"}).click()]);
    const buffer=await readFile(await file.path());
    const entry=JSON.parse(buffer.toString());
    assert.equal(await s.evaluate(()=>localStorage.getItem("vt-class-plan-1")),null);
    const upload=(name,buffer)=>({name,mimeType:"application/json",buffer});
    await t.getByLabel("Nhập tệp bài nộp").setInputFiles([upload("one.json",buffer),upload("bad.json",Buffer.from("{"))]);
    await t.getByText(/Đã nhận 1 .*Không hợp lệ 1/).waitFor();
    const raw=[entry,{...entry,alias:"HS02",answers:[1,3]},{...entry,assignment:"bad"}].map(x=>JSON.stringify(x)).join("\n");
    await t.getByLabel("Dán mã bài nộp").fill(raw);
    await t.getByRole("button",{name:"Nhận mã bài nộp"}).click();
    await t.getByText(/Đã nhận 1 .*Trùng mã 1 .*Khác đợt 1/).waitFor();
    await t.reload();
    await t.locator(".cr-stats").getByText("75%").waitFor();
    const [csv]=await Promise.all([t.waitForEvent("download"),t.locator(".cr-head button").click()]);
    assert((await readFile(await csv.path(),"utf8")).includes("HS02"));
    const [byQuestion]=await Promise.all([t.waitForEvent("download"),t.getByRole("button",{name:/CSV theo câu/}).click()]);
    assert.equal(byQuestion.suggestedFilename(),"phan-tich-cau-hoi.csv");
    await s.getByRole("button",{name:"Luyện lại câu sai"}).click();
    assert.equal(await s.locator(".pupil fieldset input:checked").count(),1);
    for(const page of [t,s])for(const width of [360,820,1440]){
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url()+" "+width);
    }
    assert.deepEqual(errors,[]);
    console.log("PASS offline teacher, pupil, QR, JSON, paste, dedup, report, CSV, responsive");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
