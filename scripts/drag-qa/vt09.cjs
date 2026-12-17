const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
server.listen(0,"127.0.0.1",async()=>{
  const browser=await chromium.launch({channel:"chrome"});
  try {
    const page=await browser.newPage({viewport:{width:390,height:850},hasTouch:true,isMobile:true});
    const click=name=>page.getByRole("button",{name,exact:true}).click();
    await page.goto("http://127.0.0.1:"+server.address().port+"/luyen-python/?bai=find");
    const editor=page.locator(".trace-editor");
    const status=page.locator(".judge [role=status]");
    await page.getByRole("heading",{name:"Truy tìm tín hiệu"}).first().waitFor(); await page.waitForFunction(()=>document.querySelector(".trace-editor")?.value.includes("pos = i"));
    await editor.fill("print(input())");
    await page.locator(".trace-input summary").click();
    await page.locator(".trace-input textarea").fill("");
    await click("Chạy ngay");
    await page.locator(".trace-error").first().waitFor();
    for(const name of ["Biến","Đầu ra","Mã"]){
      await page.locator(".trace-links").getByRole("button",{name,exact:true}).click();
      assert.equal(await editor.inputValue(),"print(input())");
    }
    await editor.fill("while True: pass");
    await click("Chấm bài");
    await click("Dừng chấm");
    await status.filter({hasText:"Đã dừng chấm"}).waitFor();
    assert.equal(await editor.inputValue(),"while True: pass");
    await click("Chấm bài");
    await status.filter({hasText:"Quá 8 giây"}).waitFor();
    await page.getByLabel("Cấp độ",{exact:true}).selectOption("ICPC");
    await page.getByLabel("Tìm bài Python").fill("doan lai cao nhat");
    await page.locator(".catalog button").filter({hasText:"Đoạn lãi cao nhất"}).click();
    await click("Tự viết");
    await editor.fill("a = list(map(int,input().split()))\nif len(a)>100: print('private_output')\nelse: print(max(sum(a[i:j]) for i in range(len(a)) for j in range(i+1,len(a)+1)))");
    await click("Chấm bài");
    await status.filter({hasText:"Đã qua 8/10"}).waitFor();
    assert.doesNotMatch(await status.innerText(),/private_output|Đầu vào|Cần in|Nhận được/);
    assert.equal(await page.getByRole("button",{name:"Mô phỏng ca sai"}).count(),0);
    console.log("PASS stop, timeout, rejudge, hidden case");
  } finally {await browser.close();server.close()}
});
