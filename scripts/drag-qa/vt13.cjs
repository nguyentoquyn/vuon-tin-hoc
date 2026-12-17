const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
server.listen(0,"127.0.0.1",async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 try{
  const c=await browser.newContext({viewport:{width:390,height:850},reducedMotion:"reduce"});
  const base="http://127.0.0.1:"+server.address().port;
  const a=await c.newPage(),b=await c.newPage();
  c.setDefaultTimeout(10000);
  await a.goto(base);
  await a.waitForFunction(()=>!!navigator.serviceWorker.controller);
  await a.evaluate(()=>{
   const d=new Date();
   localStorage.setItem("vt-garden-lesson",String(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000));
  });
  await c.setOffline(true);
  await Promise.all([a,b].map(async p=>{
   if(p===a)await p.reload();else await p.goto(base+"/#vuon-cay");
   await p.locator("#vuon-cay[data-seed=true] .actions button").waitFor();
   await p.evaluate(()=>{
    window.cheers=0;
    const tree=document.querySelector("#vuon-cay");
    new MutationObserver(records=>{for(const r of records)if(r.oldValue===null)window.cheers++})
      .observe(tree,{attributeFilter:["data-rain"],attributeOldValue:true});
   });
  }));
  await Promise.all([a,b].map(p=>p.evaluate(()=>document.querySelector("#vuon-cay .actions button").click())));
  for(const p of [a,b])await p.locator("#vuon-cay[data-seed=false]").waitFor();
  assert.equal(await a.evaluate(()=>window.cheers)+await b.evaluate(()=>window.cheers),1);
  await b.close();
  const slug=require("../../src/data/badgeTopics.json")[0].lessons[0];
  await a.evaluate(s=>localStorage.setItem("vt-path:lesson:"+s,"done"),slug);
  await a.reload();
  await a.locator("#vuon-cay[data-stage='1']").waitFor();
  await a.locator(".badge-link").click();
  await a.locator("#huy-hieu-0").click();
  await a.locator("#path-0 a[data-done]").first().waitFor();
  assert.equal(await a.locator("#path-0 .levels [data-reached]").count(),1);
  await a.keyboard.press("Escape");
  await a.goto(base+"/goc-hoc-tap/");
  const [file]=await Promise.all([a.waitForEvent("download"),a.locator("#backup-export").click()]);
  await a.evaluate(()=>localStorage.removeItem("vt-garden-water"));
  a.on("dialog",d=>d.accept());
  await a.locator("#backup-file").setInputFiles({name:"backup.json",mimeType:"application/json",buffer:require("fs").readFileSync(await file.path())});
  await a.locator("#backup-restore").click();
  await a.waitForFunction(()=>localStorage.getItem("vt-garden-water"));
  await a.clock.setFixedTime(new Date(Date.now()+7*86400000));
  await a.goto(base);
  await a.locator("#vuon-cay[data-stage='1']").waitFor();
  assert.equal(await a.locator("#vuon-cay.growing,#vuon-cay[data-rain]").count(),0);
  assert.equal(await a.evaluate(()=>localStorage.getItem("vt-garden-water").split(",").length),1);
  console.log("PASS offline garden, two tabs, evidence, restore, rest");
 }finally{await browser.close();server.close()}
});
