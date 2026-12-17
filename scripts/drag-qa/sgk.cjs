// Run after npm run build
const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
async function run(){
  const {books,links}=require("../../dist/chuong-trinh/sgk.json");
  let checked=0;
  for(const book of books){
    const pack=new Set(require("../../dist/packs/"+book.grade+".json").map(f=>f.url));
    for(const lesson of book.chapters.flatMap(c=>c.lessons)){
      const keys=[...lesson.slugs,...(lesson.sheets??[]).map(slug=>"sheet:"+slug)];
      for(const {url} of keys.flatMap(k=>links[k])){
        if(!/^\/(bai-hoc|cheatsheet|mo-phong)\//.test(url))continue;
        assert(pack.has(url),book.id+" "+url);
        checked++;
      }
    }
  }
  console.log("PASS offline pack links",checked);
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage();
    const origin="http://127.0.0.1:"+server.address().port;
    const shelf=origin+"/chuong-trinh/sgk/";
    page.setDefaultTimeout(12000);
    const errors=[];
    page.on("pageerror",e=>errors.push(e.message));
    await page.goto(origin+"/");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.goto(shelf+"#lop=10");
    await page.locator(".sgk-select input").fill("88");
    await page.locator(".sgk-primary").click();
    await page.locator("#sgk-lesson").filter({hasText:"Python"}).waitFor();
    await page.goto(shelf);
    await page.locator("#sgk-lesson").filter({hasText:"Python"}).waitFor();
    for(const width of [320,390,768,1366]){
      await page.setViewportSize({width,height:900});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),"overflow "+width);
      if(process.env.SGK_CAPTURE)await page.screenshot({path:process.env.TEMP+"/sgk"+width+".png"});
    }
    await page.locator(".sgk-grades button").first().click();
    await page.waitForURL(/lop=3&/);
    await page.context().setOffline(false);
    await page.goto(shelf+"#lop=10&bai=16");
    await page.locator('a.sgk-resource[data-type="Bài học"]').first().click();
    await page.locator("[data-sgk-return]").click();
    await page.locator("#sgk-lesson").filter({hasText:"Python"}).waitFor();
    await page.keyboard.press("Control+k");
    await page.locator("#quick-search input").fill("tin học 11 bài 14");
    await page.locator('#quick-results a[href*="sach=tin-11-cs"]').click();
    await page.waitForURL(/tin-11-cs.*bai=14/);
    await page.locator(".sgk-paper").filter({hasText:"Tr. 69"}).waitFor();
    assert.deepEqual(errors,[]);
    console.log("PASS SGK offline cold start, page, resume, grade, layout, return and quick search");
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
