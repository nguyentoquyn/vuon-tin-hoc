const assert=require("node:assert/strict");
const {chromium}=require("playwright-core");
const server=require("./static08.cjs")();
server.listen(0,"127.0.0.1",async()=>{
 const browser=await chromium.launch({channel:"chrome"});
 const base="http://127.0.0.1:"+server.address().port;
 try{
  for(const width of [390,1440]){
   const p=await browser.newPage({viewport:{width,height:900},hasTouch:width===390,isMobile:width===390,reducedMotion:width===390?"reduce":"no-preference"});
   p.setDefaultTimeout(8000);
   const el=s=>p.locator(s);
   await p.goto(base);
   await p.waitForFunction(()=>!!navigator.serviceWorker.controller);
   if(width===390)await el(".theme-toggle").first().click();
   const screen="/game/choi/?dao=thpt&che-do=luyen&man=man-hinh-meo";
   const go=async path=>{
     await p.goto(base+path);
     await p.waitForFunction(()=>!document.querySelector("astro-island[ssr][client=load]"));
   };
   await go(screen);
   async function drag(source,target,mode){
     await source.evaluate(n=>n.scrollIntoView({block:"center",behavior:"instant"}));
     const r=await source.boundingBox(), b=await target.boundingBox();
     await p.mouse.move(r.x+r.width/2,r.y+r.height/2);
     await p.mouse.down();
     await p.mouse.move(mode==="outside"?2:b.x+b.width/2,mode==="outside"?2:b.y+b.height/2,{steps:10});
     if(mode==="esc")await p.keyboard.press("Escape");
     if(mode==="second")await source.evaluate(n=>n.dispatchEvent(new PointerEvent("pointerdown",{pointerId:55,pointerType:"touch",isPrimary:false,bubbles:true})));
     await p.mouse.up();
     await p.waitForTimeout(400);
   }
   const card=el(".command-card").nth(2), monitor=el("[data-screen-drop]");
   for(const mode of ["esc","second","outside", "ok"]){
     await drag(card,monitor,mode);
     assert.equal(await el(".program [data-card-index]").count(),Number(mode==="ok"),mode);
   }
   await el(".output-line[data-draft]").first().waitFor();
   await el(".round-undo").click();
   await card.click();
   await el(".command-card").first().click();
   const button=name=>p.getByRole("button",{name,exact:true});
   await button("In thử").click();
   await button("Xem kết quả").click();
   await button("Chơi lại").click();
   await el(".command-card").first().waitFor();
   assert.equal(await el(".program [data-card-index]").count(),0);
   await go("/game/choi/?dao=tieu-hoc&che-do=luyen&man=bip-re-trai");
   await drag(el(".command-card").first(),el(".program"),"ok");
   await el(".program [data-card-index]").first().waitFor();
   await go("/game/choi/?dao=thcs&che-do=luyen&man=tim-do-so-25");
   await el(".search-cell").first().click();
   await el(".search-cell[aria-pressed=true]").waitFor();
   await go("/bai-hoc/balo-0-1-quy-hoach-dong/");
   await el('[data-launch][href*="may=balo"]').first().click();
   const f=p.frameLocator("#play-board iframe");
   const cargo=f.locator(".vo-cargo button");
   await cargo.first().waitFor();
   for(const mode of ["esc","second","outside"]){
     await drag(cargo.first(),f.locator(".ct-move-tray"),mode);
     assert.match(await f.locator(".vo-readout").innerText(),/0 điểm/,mode);
     assert.equal(await f.locator(".ct-move[data-carry]").count(),0);
   }
   for(const i of [0,2])await cargo.nth(i).click();
   await f.locator(".ct-go").click();
   await f.locator(".ct-verdict").filter({hasText:"quá tải"}).waitFor();
   for(const i of [2,1])await cargo.nth(i).click();
   await f.locator(".ct-go").click();
   await f.locator('[aria-label="Màn 1, Chuyến bay đầu, 2 sao"]').waitFor();
   await go("/game/quan-dao/#thpt");
   await p.getByRole("button",{name:"Tải đảo để chơi offline"}).first().click();
   await el('[role=status]').filter({hasText:"Đã tải"}).first().waitFor({timeout:20000});
   await p.context().setOffline(true);
   await go(screen);
   await el(".command-card").first().click();
   await el(".output-line[data-draft]").first().waitFor();
   await p.context().close();
   console.log(width,"machines, embedded 2 stars, offline OK");
   const q=await browser.newPage({viewport:{width,height:900},hasTouch:width===390,isMobile:width===390});
   q.setDefaultTimeout(8000);
   await require("./play07.cjs")(q,base);
   await q.context().close();
  }
 }finally{await browser.close();server.close()}
});
