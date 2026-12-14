import assert from "node:assert/strict";
import test from "node:test";
import {examPapers} from "../src/lib/examPapers.ts";
import {examRecall} from "../src/lib/examRecall.ts";
import {practiceMissions as missions} from "../src/lib/contestBank.ts";
import {decodeCards} from "../src/lib/recallDeck.ts";

test("Thẻ lỗi từ mọi bài thi đều hợp lệ khi lưu ngoại tuyến",()=>{
  for(const paper of examPapers) {
    const attempts=paper.ids.map(id=>({id,seconds:30,passed:0,total:5,problem:"Sai kết quả"}));
    const run={paper:paper.id,start:1000,end:31000,queue:[],attempts};
    const cards=examRecall(run,[],paper,missions).map(change=>change.card);
    assert.equal(decodeCards(JSON.stringify(cards)).length,paper.ids.length,paper.id);
  }
});

for(const level of ["HSG","ICPC"] as const) {
  const paper=examPapers.find(p=>p.level===level)!;
  const [id]=paper.ids;
  const partial={id,passed:2,total:5,seconds:20,problem:"ValueError: du-lieu-rieng"};
  const finished={paper:paper.id,start:1000,end:22000,queue:[],attempts:[partial]};

  test(level+" không ghi sổ khi còn thi, đang chấm hoặc mở lại lịch sử",()=>{
    assert.deepEqual(examRecall({...finished,end:undefined},[],paper,missions),[]);
    assert.deepEqual(examRecall({...finished,queue:[{id}]},[],paper,missions),[]);
    assert.deepEqual(examRecall(finished,[finished],paper,missions),[]);
  });

  test(level+" chỉ ghi một thẻ cho bài có nộp chưa trọn điểm và không sao chép lỗi thô",()=>{
    const changes=examRecall({...finished,attempts:[partial,{...partial,seconds:21}]},[],paper,missions);
    assert.equal(changes.length,1);
    const [{action,card}]=changes;
    assert.equal(action,"miss");
    assert.equal(card.source,level.toLowerCase());
    assert.equal(card.href,"/luyen-python/?bai="+id+"&tu-viet=1");
    assert(!JSON.stringify(card).includes("du-lieu-rieng"));
    const correct={id,passed:5,total:5,seconds:21};
    const [resolved]=examRecall({...finished,attempts:[partial,correct]},[],paper,missions);
    assert.equal(resolved.action,"remember");
    assert.equal(resolved.card.slug,card.slug);
  });
}
