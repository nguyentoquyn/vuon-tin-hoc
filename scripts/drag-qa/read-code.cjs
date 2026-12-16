const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
server.listen(0,"127.0.0.1",async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
  const page=await browser.newPage({viewport:{width:360,height:850},hasTouch:true,isMobile:true});
  const origin="http://127.0.0.1:"+server.address().port;
  page.setDefaultTimeout(16000);
  await page.goto(origin+"/ngoai-tuyen/");
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const pack=page.locator('article[data-pack="python"]');
  await pack.getByRole("button",{name:/Tải gói Python/}).click();
  await pack.getByRole("link",{name:"Mở Python"}).waitFor({timeout:60000});
  await page.context().setOffline(true);
  await page.goto(origin+"/doc-ma/");
  const input=page.locator(".py-predict textarea");
  await page.waitForSelector("astro-island:not([ssr]) .py-predict");
  async function submit(text){
   await input.fill(text);
   await page.getByText("Chạy và đối chiếu",{exact:true}).click();
  }
  await submit("8 9");
  await page.getByText("Khác từ dòng in 1").waitFor();
  await page.getByRole("button",{name:/Xem bước/}).click();
  assert.match(await page.locator(".trace-current").innerText(),/print/);
  await page.getByText("Đoán lại",{exact:true}).click();
  const answers=["8 11","1\n4\n9","A\nA\nB","YH\nNHY","[2, 4, 6]","7\n4","6","4 1\n2 2\n5 1\n3 2","2\n1\n0\n1","0\n1\n2\n3","2\n5","10\n8\n2"];
  for(const [i,answer] of answers.entries()){
   await page.setViewportSize({width:[360,820,1440][i%3],height:880});
   await page.locator(".rc-row select").selectOption(String(i));
   await page.waitForFunction(i=>document.querySelector(".rc-row select").value===String(i)&&document.querySelector(".py-predict textarea")!==null,i);
   await submit(answer);
   await page.locator(".py-outcome").waitFor();
   assert.equal(await page.locator(".py-outcome").getAttribute("data-match"),"true","reading "+i);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   console.log("PASS",i+1);
  }
  const {readings}=await import("../../src/lib/readCode.ts");
  const {answers:expected}=await import("../check-read-code.mjs");
  const choose=page.getByLabel("Chọn bài đọc mã");
  const search=page.getByLabel("Tìm bài đọc mã");
  await search.fill("duyet mat na con");
  assert.equal(await choose.locator("option:enabled").count(),1);
  await page.getByText("Xóa lọc").click();
  const topics=[...new Set(readings.slice(12).map(r=>r.topic))];
  for(const [j,topic] of topics.entries()){
    const pool=readings.filter(r=>r.topic===topic);
    const r=pool.find(r=>r.level==="ICPC")??pool.at(-1);
    const i=readings.indexOf(r);
    await page.setViewportSize({width:[360,820,1440][j%3],height:880});
    await page.getByLabel("Chuyên đề",{exact:true}).selectOption(topic);
    await page.getByLabel("Độ khó",{exact:true}).selectOption(r.level);
    await choose.selectOption(String(i));
    await input.waitFor();
    assert.equal(await page.locator(".trace-editor").inputValue(),r.code);
    await submit(expected[i]);
    await page.locator(".py-outcome").waitFor();
    assert.equal(await page.locator(".py-outcome").getAttribute("data-match"),"true",r.id);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),r.id);
    console.log("PASS",topic);
  }
  await page.reload();
  await page.getByText("Đoán đúng "+(12+topics.length)+"/"+readings.length).waitFor();
  const overview=page.locator(".rc-overview");
  await overview.locator("summary").click();
  assert.equal(await overview.locator("button").count(),new Set(readings.map(r=>r.topic)).size);
  await overview.getByRole("button",{name:/Lý thuyết trò chơi/}).click();
  await page.waitForURL("**/#rx-parity");
  await page.locator(".rc-meta strong").filter({hasText:"Ai lấy viên cuối?"}).waitFor();
  assert.equal(await page.locator(".trace-editor").inputValue(),readings.find(r=>r.id==="rx-parity").code);
  await page.getByLabel("Chưa giải",{exact:true}).check();
  assert.equal(await choose.locator("option:enabled").count(),11);
  console.log("Offline progress PASS");
 }finally{await browser.close();server.close()}
});
