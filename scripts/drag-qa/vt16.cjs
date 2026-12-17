const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const fs=require("node:fs");
const server=require("./static08.cjs")();
const serve=server.listeners("request")[0];
let upgrade=false,interrupt=true;
const lesson=require("../../dist/packs/3.json").find(f=>f.url.startsWith("/bai-hoc/"));
server.removeListener("request",serve);
server.on("request",(req,res)=>{
 if(upgrade&&req.url==="/sw.js"){
   res.setHeader("Content-Type","text/javascript");
   return res.end(fs.readFileSync("dist/sw.js","utf8").replace(/"version":"[a-f0-9]{16}"/,'"version":"0123456789abcdef"'));
 }
 if(interrupt&&req.url===lesson.url)return res.destroy();
 serve(req,res);
});
server.listen(0,"127.0.0.1",async()=>{
 const b=await chromium.launch({channel:"chrome"});
 try{
  const c=await b.newContext();
  const base="http://127.0.0.1:"+server.address().port;
  const open=async()=>{
   const p=await c.newPage();
   p.setDefaultTimeout(30000);
   await p.goto(base+"/ngoai-tuyen/?lop=3");
   await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
   await p.locator("[data-pack=grade][data-state]").waitFor();
   return p;
  };
  let p=await open();
  const state=s=>p.locator('[data-pack=grade][data-state="'+s+'"]').waitFor();
  const start=()=>p.locator("[data-pack=grade] [data-download]").click();
  await start();
  await state("paused");
  const count=()=>p.evaluate(async()=> (await (await caches.open("vt-pack-files-v2")).keys()).length);
  assert(await count()>0);
  await p.close();
  interrupt=false;
  p=await open();
  await state("paused");
  await start();
  await state("current");
  await p.evaluate(async hash=>{
   const pool=await caches.open("vt-pack-files-v2");
   await pool.delete("/_vt/file/"+encodeURIComponent(hash));
  },lesson.hash);
  await p.reload();
  await state("missing");
  await start();
  await state("current");
  upgrade=true;
  await p.evaluate(async()=>{
   const reg=await navigator.serviceWorker.ready;
   await reg.update();
   await new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>reject(Error("update timeout")),30000);
    navigator.serviceWorker.addEventListener("controllerchange",()=>{clearTimeout(timeout);resolve(true)},{once:true});
    const activate=()=>reg.waiting?.postMessage({type:"VT_UPDATE"});
    reg.installing?.addEventListener("statechange",activate);activate();
   });
  });
  await c.setOffline(true);
  const response=await p.goto(base+lesson.url);
  assert(response.ok()&&response.fromServiceWorker());
  await p.locator(".prose").first().waitFor();
  console.log("PASS interrupted grade pack, closed tab, resume, repair, SW update, offline lesson");
 }finally{await b.close();server.close()}
});
