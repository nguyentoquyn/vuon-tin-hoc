import {test} from "node:test";
import assert from "node:assert/strict";
import {teacherDemos} from "../src/data/teacherDemos.ts";
import {trialLessons} from "../src/lib/pilotFeedback.ts";
import {middleBooks} from "../src/data/sgkMiddle.ts";
import {upperBooks} from "../src/data/sgkUpper.ts";
import {templatesFor,materialize} from "../src/lib/teacherTemplates.ts";
import {decodePlan,encodePlan,type ClassItem} from "../src/lib/classPlan.ts";
import {presets,truth} from "../src/lib/logicModel.ts";

test("Ba tiết dạy thử khớp phiếu góp ý và mở đúng mẫu 45 phút kèm câu hỏi",()=>{
  const templates=templatesFor([...middleBooks,...upperBooks],[]);
  assert.equal(new Set(teacherDemos.map(t=>t.id)).size,3);
  for(const sample of teacherDemos){
    const template=templates.find(t=>t.key===sample.id);
    assert.ok(template);
    assert.equal(trialLessons.find(t=>t.id===sample.id)?.title,"Lớp "+template.grade+" · "+sample.title);
    const items=new Map<string,ClassItem>();
    const plan=materialize(template,items);
    assert.equal(plan.steps.length,sample.steps.length);
    assert.equal(plan.steps.reduce((minutes,row)=>minutes+row.minutes,0),45);
    assert.ok(plan.quiz && plan.quiz.length>=2);
    assert.deepEqual(decodePlan(encodePlan(plan),items),plan);
  }
});
test("Phiếu Công tắc thông minh dùng đúng mạch có sẵn trong Logic Studio",()=>{
  const model=presets.find(x=>x.name==="Đèn cầu thang")!.model;
  const outputs=truth(model).map(row=>row.at(-1));
  assert.deepEqual(outputs,[0,1,1,0]);
  assert.ok(teacherDemos[2].answer.includes(outputs.join(", ")));
});
