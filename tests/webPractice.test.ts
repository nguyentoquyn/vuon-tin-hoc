import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import {Script} from "node:vm";
import {webPractice} from "../src/lib/webPractice.ts";
import {validSites} from "../src/lib/webProjects.ts";

function load(slug:string,dir="lessons"){
  return webPractice(slug,readFileSync("src/content/"+dir+"/"+slug+".md","utf8"),slug);
}
test("Web Studio tách phần thân, định kiểu và hành vi từ mã bài học",()=>{
  const p=load("html-css-trang-web")!;
  assert.match(p.site.html,/Câu lạc bộ thiên văn/);
  assert.doesNotMatch(p.site.html,/<style>|<head>/i);
  assert.match(p.site.css,/42rem/);
  const dom=load("javascript-dom-su-kien")!;
  assert.equal(dom.tab,"js");
  assert.match(dom.site.html,/id="nut-dem"/);
  assert.match(dom.site.js,/addEventListener/);
  assert.match(load("javascript-dom-su-kien","sheets")!.site.html,/id="nut"/);
  assert.match(load("a6-g12-css-box-model-spacing")!.task,/340 px/);
  assert.match(load("javascript-fetch-json")!.site.js,/new Response/);
  assert.equal(load("microbit-dieu-khien-bang-cam-bien"),null);
  assert.equal(load("iframe-sandbox-gioi-han-noi-dung-nhung"),null);
  assert.equal(webPractice("x","~~~json\n{}\n~~~","JSON"),null);
});
test("Tất cả mẫu Web Studio đều lưu được và mã JS hợp cú pháp trong script thường",()=>{
  for(const dir of ["lessons","sheets"]){
    for(const file of readdirSync("src/content/"+dir).filter(f=>f.endsWith(".md"))){
      const p=load(file.slice(0,-3),dir);
      if(!p)continue;
      assert(validSites([{...p.site,id:"00000000-0000-0000-0000-000000000000"}]),file);
      assert(p.task&&p.site[p.tab],file);
      if(p.site.js)new Script(p.site.js,{filename:file});
    }
  }
});
