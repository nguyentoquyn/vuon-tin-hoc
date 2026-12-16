const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  const {questions,evaluate,validAnswers}=await import("../../src/lib/placement.ts");
  const answers=questions.map(q=>q.answer);
  assert(validAnswers(answers)&&!validAnswers(["1","1","000"]));
  assert(evaluate(answers).every(s=>s.score===3));
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({viewport:{width:360,height:850}});
    page.setDefaultTimeout(9000);
    const origin="http://127.0.0.1:"+server.address().port;
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(origin+"/danh-gia/");
    const click=name=>page.locator(".placement").getByRole("button",{name,exact:true}).click();
    await click("Bắt đầu");
    for(const [i,q] of questions.entries()){
      if(i===2){
        await page.reload();await click("Tiếp tục câu 3");
      }
      if(i===4){await click("Chưa biết");continue}
      for(const d of (i===2?"120":q.answer)){
        await page.locator(".picks").getByText(q.choices[+d],{exact:true}).click();
      }
      if(i===2){
        await page.locator(".grip").first().dragTo(page.locator(".grip").nth(1));
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await click(i===14?"Xem kết quả":"Tiếp theo");
    }
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem("vt-placement-v1"))),answers.map((v,i)=>i===4?"?":v));
    await page.reload();
    await page.getByText(/Đúng 14\/15/).waitFor();
    assert.equal(await page.locator(".placement li").count(),1);
    await page.locator(".placement summary").click();
    assert.equal(await page.locator(".placement article").count(),15);
    page.once("dialog",d=>d.accept());
    await click("Làm lại từ đầu");
    await click("Bắt đầu");
    console.log("PASS offline, drag, resume, scoring, review, reset");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
