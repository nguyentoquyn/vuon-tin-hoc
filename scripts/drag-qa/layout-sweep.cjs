const fs=require('node:fs');
const {chromium}=require('playwright-core');
const server=require('./static08.cjs')();
const games=require('./arena-scenes.json').map(([id,n])=>'/game/arcade/?khu=thi&may='+id+'&man='+n);
const labs=fs.readdirSync('dist/mo-phong').filter(id=>{
 const file='dist/mo-phong/'+id+'/index.html';
 return fs.existsSync(file)&&fs.readFileSync(file,'utf8').includes('advanced-lab');
}).map(id=>'/mo-phong/'+id+'/');
server.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch({channel:'chrome'});
 const labsOnly=process.argv.includes('--labs');
 const urls=labsOnly?[...labs]:[...labs,...games], issues=[];
 const cues=new Set();
 if(labsOnly){
   const {advancedLabs}=await import('../../src/lib/advanced.ts');
   for(const {slug} of advancedLabs){
     if(!labs.includes('/mo-phong/'+slug+'/'))issues.push({slug,error:'missing production page'});
   }
 }
 let tested=0;
 try{
 await Promise.all(Array.from({length:4},async()=>{
  const p=await browser.newPage({reducedMotion:'reduce',serviceWorkers:'block'});
  p.setDefaultTimeout(12000);
  while(urls.length){
   const url=urls.shift();
   try{
    await p.goto('http://127.0.0.1:'+server.address().port+url,{waitUntil:'domcontentloaded'});
    await p.waitForSelector(url.startsWith('/game')?'.ct-bench':'astro-island:not([ssr]) .vt-time');
    await p.evaluate(()=>document.fonts.ready);
    if(url.startsWith('/mo-phong/')){
      const cue=await p.locator('.trace-lens strong').first().innerText();
      if(!cue.trim()||cues.has(cue))issues.push({url,error:'Missing or duplicate cue: '+cue});
      cues.add(cue);
      if(labsOnly){
        await p.locator('.trace-code').evaluate(el=>el.open=true);
        const line=await p.waitForSelector('.trace-line:enabled:not([aria-current])');
        await line.click();
        if(!await line.evaluate(el=>el.matches('[aria-current]')&&Number(document.querySelector('.vt-track input').value)>0))
          throw new Error('Line did not advance playback');
      }
    }
    for(const width of [320,360,820,1440]){
     await p.setViewportSize({width,height:900});
     const problem=await p.evaluate(()=>{
       const result=[];
       if(location.pathname==="/game/arcade/"&&!document.querySelector(".ct-heading .ct-mark path")?.getTotalLength())result.push("missing machine drawing");
       if(document.documentElement.scrollWidth>innerWidth+1)result.push("page overflow");
       if(/undefined|NaN/.test(document.querySelector('.trace-lens')?.innerText))result.push('invalid lens');
       for(const el of document.querySelectorAll('.trace-lens,.trace-line,.vt-time button,.vt-play,.ct-move-tray,.ct-actions button,.ve-tools button,.ct-task,.vt-track input')){
        if(!el.clientWidth)continue;
        const r=el.getBoundingClientRect();
        if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)result.push(el.className||el.textContent.slice(0,20));
       }
       return result;
     });
     if(problem.length)issues.push({url,width,problem});
     tested++;
    }
    if(labsOnly){
      const range=p.locator('.vt-track input').first();
      for(const key of ['End','Home']){
        await range.press(key);
        const ok=await p.evaluate(key=>{
          const t=document.querySelector('.vt-track input');
          const lens=document.querySelector('.trace-lens');
          return t.value===(key==='Home'?t.min:t.max)&&!!lens?.innerText.trim()&&
            !/undefined|NaN/.test(lens.innerText)&&lens.scrollWidth<=lens.clientWidth+2;
        },key);
        if(!ok)issues.push({url,key,error:'invalid frame or lens'});
      }
    }
   }catch(e){issues.push({url,error:e.message.slice(0,120)})}
   if(tested%60===0)fs.writeFileSync('.astro/layout-progress.json',JSON.stringify({tested,issues}));
  }
 }));
 console.log({labs:labs.length,cues:cues.size,games:labsOnly?0:games.length,tested,issues:issues.length});
 fs.writeFileSync('.astro/layout-progress.json',JSON.stringify({tested,issues}));
 if(issues.length)process.exitCode=1;
 }finally{await browser.close();server.close()}
});
