const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const os=require("node:os");
const path=require("node:path");
const {spawnSync}=require("node:child_process");
const server=require("./static08.cjs")();

async function main(){
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const base="http://127.0.0.1:"+server.address().port;
  const browser=await chromium.launch({channel:"chrome"});
  const folder=fs.mkdtempSync(path.join(os.tmpdir(),"vt-pilot-"));
  const errors=[];
  try{
    for(const width of [320,820,1440]){
      const p=await browser.newPage({viewport:{width,height:820},reducedMotion:"reduce",hasTouch:width<1000});
      p.on("pageerror",e=>errors.push(e.message));
      p.on("request",r=>{if(r.method()!=="GET"||!r.url().startsWith(base+"/"))errors.push(r.method()+" "+r.url())});
      p.setDefaultTimeout(15000);
      await p.goto(base+"/");
      await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:40000});
      const usage=()=>p.evaluate(()=>localStorage.getItem("vt-usage-1"));
      assert.equal(await usage(),null);
      await p.context().setOffline(true);
      const overview=base+"/goc-hoc-tap/#thong-ke";
      await p.goto(overview);
      await p.locator("#thong-ke .toggle").click();
      const response=await p.goto(base+"/giao-vien/");
      assert(response.fromServiceWorker());
      const id=["tin-7-15","tin-10-20","tin-11-ict-4"][[320,820,1440].indexOf(width)];
      await p.locator('[data-pick="'+id+'"]').click();
      await p.locator("#"+id+' a[href*="dong-hanh"]').click();
      await p.waitForSelector("#pilot select");
      assert.equal(await p.locator("#pilot select").inputValue(),id);
      for(const [name,value] of Object.entries({mode:"mixed",time:"15plus",participation:"most",blocker:"none",reuse:"yes"}))
        await p.locator(`#pilot [name="${name}"][value="${value}"]`).check();
      if(width!==320)await p.locator('#pilot [name="interest"][value="yes"]').check();
      await p.locator("#pilot button[type=submit]").click();
      await p.waitForSelector("#pilot-result textarea");
      assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      const download=p.waitForEvent("download");
      await p.locator("#pilot-download").click();
      const file=path.join(folder,width+".json");
      await (await download).saveAs(file);
      const data=JSON.parse(fs.readFileSync(file,"utf8"));
      assert.equal(data.lesson,id);
      assert.equal(data.interest,width===320?"skip":"yes");
      await p.locator('#pilot [name="reuse"][value="no"]').check();
      assert(await p.locator("#pilot-result").isHidden());
      await p.goto(overview);
      await p.waitForSelector("#thong-ke dl");
      assert(!(await usage()).includes(id));
      const stats=p.waitForEvent("download");
      await p.locator("#thong-ke .save").click();
      const summary=JSON.parse(fs.readFileSync(await (await stats).path(),"utf8"));
      assert.equal(summary["Lượt xuất phản hồi"],1);
      assert.equal(summary["Lượt mở trang"],4);
      await p.locator("#thong-ke .toggle").click();
      await p.reload();
      assert.equal(await usage(),null);
      await p.context().close();
      console.log(width,id,"PASS offline feedback, usage consent and reset");
    }
    assert.deepEqual(errors,[]);
    const run=()=>spawnSync(process.execPath,["scripts/pilot-report.mjs",folder],{encoding:"utf8"});
    const result=run();
    assert.equal(result.status,0,result.stderr);
    assert.match(result.stdout,/2 \/ 2/);
    fs.writeFileSync(path.join(folder,"private-name.json"),'{"name":"test"}');
    const rejected=run();
    assert.equal(rejected.status,2);
    assert(!rejected.stdout.includes("private-name"));
    console.log("PASS synthetic report, skipped answers and invalid JSON schema");
  }finally{
    await browser.close();
    for(const name of fs.readdirSync(folder))fs.unlinkSync(path.join(folder,name));
    fs.rmdirSync(folder);
  }
}
main().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
