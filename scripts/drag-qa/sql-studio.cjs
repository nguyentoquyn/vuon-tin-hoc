const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  const {databases}=await import("../../src/lib/sqlSamples.ts");
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage();
    page.setDefaultTimeout(9000);
    page.on("pageerror",e=>console.log(e.message));
    page.on("requestfailed",r=>console.log(r.url(),r.failure()));
    page.on("console",e=>{if(e.type()==="error")console.log(e.text().slice(0,160))});
    page.on("dialog",d=>d.accept());
    const origin="http://127.0.0.1:"+server.address().port;
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(origin+"/sql-studio/");
    const click=name=>page.locator(".sql").getByRole("button",{name,exact:true}).click();
    const editor=page.locator(".sql textarea");
    await page.locator(".sql-schema button").first().waitFor();
    await page.locator(".sql-schema button").filter({hasText:"ket_qua"}).click();
    await page.locator(".sql-fk").first().click();
    await page.locator(".sql-pair [aria-live]").getByText("An",{exact:true}).waitFor();
    await page.locator(".sql-data summary").click();
    await click("Kiểm tra bài");
    await page.getByText(/Chưa khớp/).waitFor();
    await editor.fill("SELECT foo FROM hoc_sinh");
    await click("▶ Chạy SQL");
    await page.getByText(/no such column/).waitFor();
    for(const [i,d] of databases.entries()){
      await page.setViewportSize({width:[360,820,1440][i],height:850});
      if(i)await page.getByLabel("Bộ dữ liệu").selectOption(String(i));
      await page.locator(".sql-schema button").nth(2).waitFor();
      for(const [j,t] of d.tasks.entries()){
        await page.getByLabel("Bài thực hành").selectOption(String(j));
        await editor.fill(t.sql);
        await click("Kiểm tra bài");
        await page.getByText("✓ Khớp kết quả mẫu").waitFor();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),t.title);
      }
      console.log(d.name,"PASS",d.tasks.length);
    }
    await click("Lưu truy vấn");
    await page.reload();
    await page.getByText(/Truy vấn trên máy/).click();
    await page.locator(".sql details .sql-actions button").first().click();
    assert.equal(await editor.inputValue(),databases[2].tasks[5].sql);
    await editor.fill("CREATE TABLE test(v); INSERT INTO test VALUES (42); SELECT v FROM test;");
    await click("▶ Chạy SQL");
    await page.locator(".sql-body td").filter({hasText:"42"}).waitFor();
    console.log("PASS offline, feedback, save, restore and write");
    await page.goto(origin+"/");
    await page.goto(origin+"/sql-studio/#a6-g11-sql-truy-van-theo-cau-hoi");
    await page.locator(".sql-body td").first().waitFor();
    assert.deepEqual(await page.locator(".sql-body td").allTextContents(),["2","4","6"]);
    await page.locator(".sql-body summary").click();
    await click("Dùng câu mẫu");
    await click("Kiểm tra bài");
    await page.getByText("✓ Khớp kết quả mẫu").waitFor();
    assert.deepEqual(await page.locator(".sql-body td").allTextContents(),["Phương","Linh"]);
    // A fresh navigation reopens the SQL page, like following a link from a lesson.
    for(const [slug,value] of [["sql-phan-trang-bang-con-tro","A04"],["phieu/sql-case-xep-loai","Đạt"]]){
      await page.goto(origin+"/");
      await page.goto(origin+"/sql-studio/#"+slug);
      await page.locator(".sql-body td").filter({hasText:value}).first().waitFor();
      await click("Lưu truy vấn");
      await page.getByText(/Đã lưu một bản/).waitFor();
    }
    await page.reload();
    await page.getByText(/Truy vấn trên máy/).click();
    await page.locator(".sql details .sql-actions button").first().click();
    await click("▶ Chạy SQL");
    await page.locator(".sql-body td").filter({hasText:"Đạt"}).first().waitFor();
    console.log("PASS offline lesson, exercise, sheet, saved standalone example");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
