import test from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {suggestions} from "../src/lib/recallFollowup.ts";
import {practiceMissions} from "../src/lib/contestBank.ts";
import {pythonCard} from "../src/lib/pythonRecall.ts";
import {recallLessons} from "../src/lib/recallLessons.ts";
import {machineTopics} from "../src/lib/recallGames.ts";

test("Mỗi chuyên đề Python và máy Đấu trường có đủ ba hình thức luyện",()=>{
  const cards=practiceMissions.map(m=>pythonCard(m,"Sai kết quả","python"));
  for(const [topic] of Object.entries(machineTopics)) cards.push({...cards[0],topic,lesson:undefined,source:"game",href:undefined});
  for(const card of cards) {
    const [group]=suggestions([card],100);
    assert.equal(group.links.length,3,card.topic);
    assert.match(group.links[0].href,/^\/bai-hoc\//);
    assert.match(group.links[1].href,/^\/mo-phong\//);
    assert.match(group.links[2].href,/^\/game\//);
  }
  for(const [slug] of Object.values(recallLessons)) assert(existsSync("src/content/lessons/"+slug+".md"),slug);
});
test("Ưu tiên đúng thẻ khó, gộp cùng chủ đề và không suy đoán bài không có liên kết",()=>{
  const base={title:"A",slug:"tim-kiem",question:"?",answer:"!"};
  const hard={...base,topic:"Tìm kiếm",reviews:[-99,-100]};
  const result=suggestions([base,hard,{...hard,reviews:[-100]}],100);
  assert.equal(result.length,1);
  assert.equal(result[0].misses,2);
  assert.deepEqual(result[0].links.map(l=>l.kind),["Bài học","Mô phỏng","Game"]);
  assert.equal(suggestions([{...base,slug:"unknown",title:"constructor"}],100)[0].links.length,1);
});
