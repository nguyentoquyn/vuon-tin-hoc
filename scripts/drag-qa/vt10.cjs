const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
server.listen(0,"127.0.0.1",async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
  const page=await browser.newPage({viewport:{width:390,height:850},reducedMotion:"reduce"});
  page.setDefaultTimeout(9000);
  page.on("dialog",d=>d.accept());
  const base="http://127.0.0.1:"+server.address().port;
  const click=name=>page.getByRole("button",{name,exact:true}).click();
  await page.goto(base);
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await page.context().setOffline(true);
  await page.goto(base+"/data-studio/");
  await page.locator(".data-studio summary").click();
  await click("Dùng dữ liệu");
  await page.locator(".data-studio [role=alert]").waitFor();
  await page.getByLabel("Bảng mẫu").selectOption("1");
  await click("↶ Hoàn tác đổi bảng");
  assert.equal(await page.getByLabel("Tiêu đề 1",{exact:true}).inputValue(),"Ngày");
  await click("Lưu trên máy");
  await click("③ Sản phẩm");
  const dialog=page.locator(".studio-path dialog");
  await dialog.locator("button").first().click();
  await dialog.locator("button").first().click();
  assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem("vt-folio-1")).items.length),1);
  await click("Đóng");
  for(const kind of ["web","sql"]){
   await page.goto(base+"/"+kind+"-studio/");
   const web=kind==="web";
   const editor=page.locator(web?".web-split textarea":".sql-body textarea");
   const code=web?"<h1>Vườn Tin Học</h1>":"SELECT 915 AS test";
   await editor.fill(code);
   const [file]=await Promise.all([page.waitForEvent("download"),click(web?"Xuất dự án":"Xuất truy vấn")]);
   await editor.fill("changed");
   await page.locator('input[type=file]').first().setInputFiles(await file.path());
   if(web)await click("Dùng trang này");
   await page.waitForFunction(c=>document.querySelector("textarea")?.value===c,code);
   await click(web?"↶ Hoàn tác đổi trang":"↶ Hoàn tác thay mẫu");
   assert.equal(await editor.inputValue(),"changed");
   console.log(kind,"round trip OK");
  }
 }finally{await browser.close();server.close()}
});
