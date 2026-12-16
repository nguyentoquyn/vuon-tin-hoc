const server=require('./static08.cjs')(),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
server.listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  for(const width of [360,820,1440]){
   const touch=width<1000;
   const p=await b.newPage({viewport:{width,height:880},isMobile:touch,hasTouch:touch});
   await p.goto('http://127.0.0.1:'+server.address().port+'/mo-phong/phong-thi-nghiem/');
   await p.waitForSelector('astro-island:not([ssr]) .xp-bars');
   const v=p.locator('.xp-stem input').first(),input=p.locator('#xp-values');
   const initial=await input.inputValue();
   await v.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
   const r=await v.boundingBox(),x=r.x+r.width/2,y=r.y;
   if(touch){
    const session=await p.context().newCDPSession(p);
    const move=(type,dy)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:dy?[{x,y:y+dy}]:[]});
    for(const end of ['touchCancel','touchEnd']){
      await move('touchStart',55);
      await move('touchMove',34);
      await move('touchMove',15);
      assert.equal(await input.inputValue(),initial);
      await move(end);
      if(end==='touchCancel')assert.equal(await input.inputValue(),initial);
    }
   }else{
    await p.mouse.move(x,y+55);await p.mouse.down();
    await p.mouse.move(x,y+15,{steps:12});
    assert.equal(await input.inputValue(),initial);
    await p.mouse.up();
   }
   assert.notEqual(await input.inputValue(),initial);
   assert.equal((await input.inputValue()).split(',')[0],await v.inputValue());
   await p.locator('.xp-top select').selectOption("1");
   await p.locator(".vt-draw").waitFor();
   await p.locator('.xp-top select').selectOption("0");
   await p.locator('.xp-presets select').selectOption("asc");
   const sorted=(await input.inputValue()).split(',').map(Number);
   assert.deepEqual(sorted,[...sorted].sort((a,b)=>a-b));
   console.log(width,"PASS");await p.close();
  }
 }finally{await b.close();server.close()}
})
