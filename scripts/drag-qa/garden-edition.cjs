const assert=require("node:assert/strict");
const fs=require("node:fs");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
const routes=process.argv.includes("--workspaces")?[
  ["/san-choi-python/",".studio-position"],["/sql-studio/","astro-island:not([ssr])"],
  ["/logic-studio/",".logic-output"],["/data-studio/","astro-island:not([ssr])"],
  ["/web-studio/","astro-island:not([ssr])"],["/thi-thu/","astro-island:not([ssr])"],
  ["/tot-nghiep/","astro-island:not([ssr])"],["/game/arcade/",".arcade-bench","arcade"],
  ["/game/arcade/?khu=thi&may=balo&man=1",".ct-heading .ct-mark","balo"],
  ...["xep-lenh","doan-buoc","tim-loi","dung-man-hinh","cong-bit"].map((id,i)=>
    ["/game/choi/?dao="+(["tieu-hoc","thcs"][i]||"thpt")+"&che-do=arcade&man="+id,'.play-cabinet[data-game="'+id+'"]',id])
]:[
  ["/",".sprout-horizon"],["/thu-vien/",".catalog-card"],["/chuong-trinh/",".garden-levels"],
  ["/mo-phong/",".lab-gallery article"],["/game/",".launch-dock"],
  ["/bai-hoc/tim-kiem/",".resourcehead"],["/cheatsheet/tim-kiem/",".resourcehead"]
];
async function run(){
  const out=".astro/garden-edition";
  fs.mkdirSync(out,{recursive:true});
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({channel:"chrome"});
  try{
    for(const [width,theme] of [[320,"dark"],[768,"light"],[1024,"dark"],[1440,"light"],[1440,"dark"]]){
      const p=await browser.newPage({viewport:{width,height:880},hasTouch:width<=768,reducedMotion:"reduce",serviceWorkers:"block"});
      const errors=[];
      p.on("pageerror",e=>errors.push(e.message));
      p.setDefaultTimeout(16000);
      await p.addInitScript(t=>localStorage.setItem("vuon-tin-theme",t),theme);
      for(const [path,selector,name] of routes){
        await p.goto("http://127.0.0.1:"+server.address().port+path);
        await p.waitForSelector(selector);
        await p.evaluate(()=>document.fonts.ready);
        const check=async()=>{
          const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
          assert(overflow<=1,width+" "+path+" overflow "+overflow);
        };
        await check();
        await p.screenshot({path:out+"/"+(name||path.split("/")[1]||"home")+"-"+width+"-"+theme+".png"});
        if(path.includes("tim-kiem")){
          if(await p.locator("#class-tools").isVisible())await p.locator("#class-tools").click();
          await p.locator(".teacher-view summary").click();
          await p.waitForSelector(".teacher-view[open] .tv-controls");
          await check();
        }
      }
      assert.deepEqual(errors,[]);
      console.log(width,theme,"PASS",routes.length);
      await p.context().close();
    }
  }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
