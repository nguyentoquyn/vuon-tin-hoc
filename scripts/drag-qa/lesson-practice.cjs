// Run against a production build, including the real service worker and Python pack.
const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const origin="http://127.0.0.1:"+server.address().port;
    const context=await browser.newContext({viewport:{width:360,height:840},hasTouch:true,isMobile:true});
    const page=await context.newPage();
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.setDefaultTimeout(15000);
    await page.goto(origin+"/ngoai-tuyen/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    const pack=page.locator('article[data-pack="python"]');
    await pack.getByRole("button",{name:/Tải gói Python/}).click();
    await pack.getByRole("link",{name:"Mở Python"}).waitFor({timeout:60000});
    const examples=[
      ["python","python-lap-trinh-co-ban"],["web","javascript-dom-su-kien"],
      ["logic","kiem-thu-ba-dieu-kien"],["data","phan-tich-du-lieu-csv"],
      ["sql","a6-g11-sql-truy-van-theo-cau-hoi"]
    ];
    for(const [,slug] of examples)await page.goto(origin+"/bai-hoc/"+slug+"/");
    await context.setOffline(true);
    for(const [studio,slug] of examples){
      const path="/bai-hoc/"+slug+"/";
      console.log(studio,path);
      await page.goto(origin+path);
      await page.locator('[data-studio-link="'+studio+'"]').click();
      await page.locator('a[href*="'+path+'#thuc-hanh"]').first().waitFor();
      if(studio==="python"){
        await page.getByText("Mở lại ví dụ",{exact:true}).waitFor();
        assert.match(await page.locator(".trace-editor").inputValue(),/so_ve/);
        assert.equal(await page.locator(".trace-input textarea").inputValue(),"4");
        await page.getByRole("button",{name:"Chạy ngay",exact:true}).click();
        await page.getByText("Đã chạy xong",{exact:true}).waitFor();
        assert.match(await page.locator(".trace-output pre").innerText(),/Tổng tiền/);
      }else if(studio==="web"){
        await page.getByText("Mở lại ví dụ",{exact:true}).waitFor();
        await page.locator(".web-run").click();
        const frame=page.frameLocator('iframe[title="Trang web của bạn"]');
        await frame.locator("#nut-dem").click();
        assert.match(await frame.locator("#diem").innerText(),/1/);
      }else if(studio==="logic"){
        await page.getByText("Mạch ban đầu",{exact:true}).waitFor();
        assert.equal(await page.locator(".logic-output").innerText(),"Y = 1");
        await page.getByLabel("Đầu vào C",{exact:true}).click();
        assert.equal(await page.locator(".logic-output").innerText(),"Y = 0");
      }else if(studio==="data"){
        await page.getByText("Bảng ban đầu",{exact:true}).waitFor();
        assert.equal(await page.getByLabel("Dòng 1 cột 2",{exact:true}).inputValue(),"12");
      }else{
        await page.locator(".sql-body td").first().waitFor();
        assert.deepEqual(await page.locator(".sql-body td").allTextContents(),["2","4","6"]);
      }
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"overflow "+studio);
      await page.locator('a[href*="'+path+'#thuc-hanh"]').first().click();
      await page.locator("#thuc-hanh").waitFor();
    }
    await page.setViewportSize({width:1366,height:900});
    const hash="#lop=10&sach=tin-10&chuong=5&bai=16";
    await page.goto(origin+"/chuong-trinh/sgk/"+hash);
    await page.locator('a.sgk-resource[href*="/san-choi-python/"][href*="hoc=python-lap-trinh-co-ban"]').first().click();
    await page.locator(".practice-origin a").click();
    await page.locator("[data-sgk-return]").click();
    await page.waitForURL(origin+"/chuong-trinh/sgk/"+hash);
    await page.locator(".sgk-paper").filter({hasText:"Python"}).waitFor();
    await page.goto(origin+"/web-studio/#hoc=unknown");
    await page.locator(".practice-origin p").filter({hasText:"Không tìm thấy"}).waitFor();
    assert.deepEqual(errors,[]);
    console.log("PASS lesson handoffs and return links in all five studios offline");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
