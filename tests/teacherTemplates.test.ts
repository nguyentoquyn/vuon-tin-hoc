import {test} from "node:test";
import assert from "node:assert/strict";
import {primaryBooks} from "../src/data/sgkPrimary.ts";
import {middleBooks} from "../src/data/sgkMiddle.ts";
import {upperBooks} from "../src/data/sgkUpper.ts";
import {templatesFor,materialize} from "../src/lib/teacherTemplates.ts";
import {encodePlan,decodePlan,type ClassItem} from "../src/lib/classPlan.ts";

test("Mọi bài SGK có mẫu 45 phút, mở được qua liên kết và có phiếu mẫu ở mỗi lớp",()=>{
  const books=[...primaryBooks,...middleBooks,...upperBooks];
  const templates=templatesFor(books,[]);
  const map=new Map<string,ClassItem>();
  const grades=new Set<number>();
  assert.equal(templates.length,books.flatMap(b=>b.chapters.flatMap(c=>c.lessons)).length);
  for(const t of templates){
    const plan=materialize(t,map);
    assert.equal(plan.steps.length,4);
    assert.equal(plan.steps.reduce((s,row)=>s+row.minutes,0),45);
    if(plan.quiz?.length)grades.add(t.grade);
    assert.equal(encodePlan(decodePlan(encodePlan(plan),map)!),encodePlan(plan),t.key);
    assert.ok(plan.steps.every(row=>map.get(row.id)?.url.startsWith("/chuong-trinh/sgk/#")));
  }
  assert.equal(map.size,templates.length*4);
  assert.equal(grades.size,10);
});
