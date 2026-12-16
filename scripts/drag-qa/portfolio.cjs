const assert=require("node:assert/strict");
const {readFile}=require("node:fs/promises");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage({viewport:{width:360,height:850},hasTouch:true,isMobile:true});
    const origin="http://127.0.0.1:"+server.address().port;
    page.setDefaultTimeout(9000);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("dialog",d=>d.accept());
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.evaluate(()=>{
      const id=crypto.randomUUID();
      localStorage.setItem("vt-python-project:"+id,JSON.stringify({id,name:"Python lớp 10",code:"print(75)",input:"secret-input",updated:1}));
      localStorage.setItem("vt-web-projects-1",JSON.stringify([{id,name:"Web lớp 10",html:"<script>throw Error(123)</script>",css:"",js:""}]));
      localStorage.setItem("vt-sql-queries-1",JSON.stringify([{id,name:"Bài SQL",db:0,sql:"SELECT 42"}]));
      localStorage.setItem("vt-logic-1",JSON.stringify({bits:[1,0,0],three:false,gates:[{op:"AND",a:0,b:1}]}));
      localStorage.setItem("vt-data-studio-1",JSON.stringify({headers:["X","Y"],rows:[["1","2"]]}));
    });
    await page.context().setOffline(true);
    await page.goto(origin+"/ho-so/");
    const click=name=>page.locator(".pf").getByRole("button",{name,exact:true}).click();
    const source=page.locator(".pf-source button");
    await source.first().waitFor();
    assert.equal(await source.count(),5);
    for(const title of ["Python lớp 10","Web lớp 10"]){
      if(!(await source.first().isVisible()))await page.locator(".pf-shelf summary").click();
      await source.filter({hasText:title}).click();
      await page.locator(".pf form textarea").first().fill("Câu chuyện "+title);
      await click("Lưu sản phẩm");
      await page.locator(".pf-grid").getByText(title,{exact:true}).waitFor();
    }
    await click("Đưa lên Web lớp 10");
    await page.reload();
    const cards=page.locator(".pf-grid article");
    await cards.first().waitFor();
    assert.equal(await cards.first().locator("h3").innerText(),"Web lớp 10");
    const download=async()=>{
      const [file]=await Promise.all([page.waitForEvent("download"),click("Xuất HTML")]);
      return readFile(await file.path(),"utf8");
    };
    await cards.first().getByRole("checkbox").check();
    const cover=await download();
    assert(cover.includes("Web lớp 10")&&!cover.includes("Python lớp 10")&&!cover.includes("throw Error"));
    await page.getByLabel("Kèm mã và dữ liệu").check();
    const full=await download();
    assert(full.includes("&lt;script&gt;")&&!full.includes("<script>")&&!full.includes("secret-input"));
    await cards.last().getByRole("checkbox").check();
    await click("Trình chiếu · 2");
    await click("Tiếp →");
    assert.equal(await page.locator(".pf dialog h3").innerText(),"Python lớp 10");
    await page.keyboard.press("Escape");
    for(const width of [360,820,1440]){
      await page.setViewportSize({width,height:850});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width));
    }
    await cards.first().getByText("Xóa",{exact:true}).click();
    assert.equal(await cards.count(),1);
    assert(await page.evaluate(()=>localStorage.getItem("vt-web-projects-1")));
    assert.deepEqual(errors,[]);
    console.log("PASS offline portfolio, five sources, order, privacy, export, slideshow, delete and layout");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
