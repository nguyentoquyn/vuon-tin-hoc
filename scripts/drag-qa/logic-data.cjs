const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    for(const width of [360,820,1440]){
      const page=await browser.newPage({viewport:{width,height:860},hasTouch:width<900,isMobile:width<900});
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      page.on("dialog",d=>d.accept());
      page.setDefaultTimeout(10000);
      const click=name=>page.getByRole("button",{name,exact:true}).click();
      const fits=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width));
      await page.goto(origin+"/");
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await page.context().setOffline(true);
      await page.goto(origin+"/logic-studio/");
      await page.waitForSelector("astro-island:not([ssr]) .logic");
      await click(/^Đầu vào B · [01]$/);
      assert.equal(await page.locator(".logic-output").innerText(),"Y = 1");
      await click("Thêm cổng");
      assert.equal(await page.locator(".logic-gate").count(),2);
      await page.getByLabel("Mạch mẫu").selectOption("3");
      await click("Dùng mạch này");
      assert.equal(await page.locator(".logic-table tbody tr").count(),8);
      await fits();
      await page.getByLabel("Thử thách",{exact:true}).selectOption("1");
      await click("Dùng mạch này");
      await page.getByLabel("Loại cổng").selectOption("XOR");
      await page.getByText(/Hoàn thành!/).waitFor();
      await page.reload();
      await page.locator(".logic-gate").filter({hasText:"XOR"}).waitFor();
      await page.goto(origin+"/data-studio/");
      await page.waitForSelector("astro-island:not([ssr]) .data-studio");
      await click("Bảng chân trị");
      const stats=page.locator(".ds-stats strong");
      assert.equal(await stats.nth(1).innerText(),"0,5");
      assert.equal(await page.getByLabel("Tiêu đề 2").inputValue(),"Y");
      await page.locator(".data-studio summary").click();
      await page.getByLabel("Dữ liệu CSV").fill("Lớp;Điểm\n10A;2,5\n10B;4\n11C;-2");
      await click("Dùng dữ liệu");
      assert.equal(await stats.nth(2).innerText(),"2,5");
      await page.getByLabel("Biểu đồ",{exact:true}).selectOption("line");
      await page.locator(".ds-chart polyline").waitFor();
      await page.getByLabel("Dòng 1 cột 2").fill("5");
      await page.getByLabel("Lọc dòng").fill("10");
      assert.equal(await stats.first().innerText(),"9");
      await click("Lưu trên máy");
      await fits();
      await page.reload();
      await page.getByText("Đã mở bảng trên máy.").waitFor();
      assert.equal(await stats.first().innerText(),"7");
      assert.deepEqual(errors,[]);
      await page.context().close();
      console.log(width,"PASS offline gates, challenge, transfer, CSV, chart, filter and persistence");
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
