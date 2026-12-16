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
 const urls=[...labs,...games], issues=[];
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
    for(const width of [360,820,1440]){
     await p.setViewportSize({width,height:900});
     const problem=await p.evaluate(()=>{
       const result=[];
       if(document.documentElement.scrollWidth>innerWidth+1)result.push("page overflow");
       for(const el of document.querySelectorAll('.vt-time button,.vt-play,.ct-move-tray,.ct-actions button,.ve-tools button,.ct-task,.vt-track input')){
        if(!el.clientWidth)continue;
        const r=el.getBoundingClientRect();
        if(r.left< -1||r.right>innerWidth+1||el.scrollWidth>el.clientWidth+2)result.push(el.className||el.textContent.slice(0,20));
       }
       return result;
     });
     if(problem.length)issues.push({url,width,problem});
     tested++;
    }
   }catch(e){issues.push({url,error:e.message.slice(0,120)})}
   if(tested%60===0)fs.writeFileSync('.astro/layout-progress.json',JSON.stringify({tested,issues}));
  }
 }));
 console.log({labs:labs.length,games:games.length,tested,issues:issues.length});
 fs.writeFileSync('.astro/layout-progress.json',JSON.stringify({tested,issues}));
 if(issues.length)process.exitCode=1;
 }finally{await browser.close();server.close()}
});
