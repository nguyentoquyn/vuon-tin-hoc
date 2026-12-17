// Run after build. Mount each article in an isolated document, without loading
// third-party links, labs or runtime workers thousands of times.
const {chromium}=require("playwright-core");
const {buildSync}=require("esbuild");
const fs=require("node:fs");
const assert=require("node:assert/strict");
async function scan(){
  const browser=await chromium.launch({channel:"chrome"});
  try{
    const page=await browser.newPage();
    const bundle=buildSync({stdin:{contents:'export {inlineLesson} from "./src/lib/inlineLesson.ts"; export {addReview} from "./src/lib/lessonReview.ts";',resolveDir:process.cwd()},bundle:true,format:"iife",
      globalName:"lesson",write:false,loader:{".css":"empty"}});
    await page.addScriptTag({content:bundle.outputFiles[0].text});
    const files=fs.readdirSync("dist/bai-hoc",{withFileTypes:true}).filter(f=>f.isDirectory());
    const results=[];
    for(let i=0;i<files.length;i+=45){
      const articles=files.slice(i,i+45).map(f=>fs.readFileSync("dist/bai-hoc/"+f.name+"/index.html","utf8")
        .match(/<article class="prose"[\s\S]+?<\/article>/)[0]);
      results.push(...await page.evaluate(entries=>entries.map(html=>{
        const article=new DOMParser().parseFromString(html,"text/html").querySelector("article");
        const review=article.querySelector("#lesson-review");
        if(review)lesson.addReview(article,review);
        lesson.inlineLesson(article);
        const panel=article.querySelector("#thu-cung-bip");
        if(!panel)return [article.dataset.lessonId,"none",null,null,article.querySelector("#thuc-hanh-cung-bip")?"station":review?.dataset.mode];
        if(!panel.querySelector(".mini-task > *")||!panel.nextElementSibling)throw Error(article.dataset.lessonId);
        return [article.dataset.lessonId,panel.querySelector(".mini-head strong").textContent,panel.querySelector(".mini-quote")?.textContent,article.querySelector("#ghep-cung-bip .mini-head strong")?.textContent];
      }),articles));
    }
    const counts={};
    for(const [,kind,,second] of results){
      counts[kind]=(counts[kind]??0)+1;
      if(second)counts[second]=(counts[second]??0)+1;
    }
    console.log(files.length,counts);
    const fallback=results.filter(r=>r[1]==="none");
    console.log("Additional stations or reviews",fallback.filter(r=>r[4]).length,"no panel",fallback.filter(r=>!r[4]).length);
    fs.writeFileSync(".astro/inline-coverage.json",JSON.stringify(results));
    assert(results.length>1000);
    assert.deepEqual(fallback.filter(r=>!r[4]).map(r=>r[0]),[],"Missing inline practice, station or review");
    assert(results.length-fallback.length>=1500);
    assert(counts["Ghép cho đúng"]>=62&&counts["Thử với Python"]>=14&&counts["Thử thuật toán"]>=47);
  }finally{await browser.close()}
}
scan().catch(e=>{console.error(e);process.exitCode=1});
