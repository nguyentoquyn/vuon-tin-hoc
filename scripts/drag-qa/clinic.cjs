const server=require('./static08.cjs')(),{chromium}=require('playwright-core'), assert=require("node:assert/strict");
server.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
  const page=await browser.newPage({viewport:{width:360,height:850}});
  const origin='http://127.0.0.1:'+server.address().port;
  page.on('pageerror',e=>console.log(e.message));
  await page.goto(origin+'/ngoai-tuyen/');
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
  const pack=page.locator('article[data-pack="python"]');
  await pack.getByRole("button",{name:/Tải gói Python/}).click();
  await pack.getByRole("link",{name:"Mở Python"}).waitFor({timeout:60000});
  await page.context().setOffline(true);
  await page.goto(origin+'/phong-kham/');
  const lab=page.locator('astro-island:not([ssr]) .clinic');
  await lab.waitFor();
  await lab.getByText(/Gợi ý 1/).click();
  const editor=lab.locator('textarea');
  const draft=(await editor.inputValue()).replace('range(1, n)','range(1, n + 1)');
  const invalid="if True\n    print(1)";
  await editor.fill(invalid);
  await page.reload();
  await lab.waitFor();
  assert.equal(await editor.inputValue(),invalid);
  await lab.getByText(/Kiểm tra bản sửa/).click();
  await lab.getByRole('button',{name:/Sửa dòng 1/}).click();
  assert.equal(await editor.evaluate(n=>n instanceof HTMLTextAreaElement && n.value.slice(n.selectionStart,n.selectionEnd)),"if True");
  await editor.fill(draft);
  const groups=lab.locator('.cl-wards button');
  await groups.nth(1).click();
  await groups.first().click();
  assert.equal(await editor.inputValue(),draft);
  await lab.getByText(/Kiểm tra bản sửa/).click();
  await lab.getByText('Đã chữa khỏi!').waitFor();
  assert.equal(await lab.locator('article:nth-child(2)>details').count(),4);
  for(const width of [360,820,1440]){
    await page.setViewportSize({width,height:850});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await lab.getByText(/Ca tiếp theo/).click();
  const total=await groups.count();
  assert.equal(total,8);
  await lab.getByRole("searchbox").fill("phan cong toi uu");
  await lab.locator(".cl-search button").first().click();
  await lab.getByRole("heading",{name:"Phân công tối ưu"}).waitFor();
  await page.setViewportSize({width:360,height:850});
  for(let i=1;i<total;i++){
    await groups.nth(i).click();
    for(let k=1;k<=3;k++)await lab.getByText('Gợi ý '+k+'/3').click();
    await lab.getByText('Xem cách sửa').click();
    await editor.fill(await lab.locator('.cl-note>pre').innerText());
    await lab.getByText(/Kiểm tra bản sửa/).click();
    await lab.getByText('Đã chữa khỏi!').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  }
  await page.reload();
  await lab.getByText("Đã chữa "+total+"/").waitFor();
  console.log('Clinic Python offline passed');
 }finally{await browser.close();server.close()}
})
