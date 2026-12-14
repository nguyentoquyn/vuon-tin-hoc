import assert from "node:assert/strict";
import test from "node:test";
import {pythonCard} from "../src/lib/pythonRecall.ts";
import {practiceMissions} from "../src/lib/contestBank.ts";
import {decodeCards,updateCards} from "../src/lib/recallDeck.ts";

const mission=practiceMissions[0];

test("Sổ Python chỉ lưu gợi ý theo loại lỗi, không chép ngoại lệ hoặc mã của học sinh",()=>{
  const card=pythonCard({...mission,code:"secret-source"},"Dòng 3 · IndexError: secret-message","python");
  assert.match(card.question,/chỉ số cuối/);
  assert.doesNotMatch(JSON.stringify(card),/secret|IndexError|Dòng 3/);
  const timeout=pythonCard(mission,"Quá 8 giây ở ca 3","python");
  assert.match(timeout.question,/gấp đôi/);
  assert.deepEqual(updateCards([card],timeout,"miss",20000),[{...timeout,schedule:{last:20000,due:20000,stage:0}}]);
  assert.match(pythonCard(mission,"Vượt giới hạn đầu ra","python").question,/Lệnh in/);
});

test("Thẻ sai đáp án dùng ví dụ công khai, mở đúng bài tự viết trên toàn kho",()=>{
  for(const m of practiceMissions) {
    const card=pythonCard(m,"Sai kết quả","python");
    assert.ok(card.question.endsWith(m.tests[0][0]),m.id);
    assert.ok(card.answer.includes(m.tests[0][1]),m.id);
    assert.equal(card.href,"/luyen-python/?bai="+m.id+"&tu-viet=1");
    assert.deepEqual(decodeCards(JSON.stringify([card])),[card]);
  }
});

test("Chấm đúng tại phòng luyện hẹn ôn cả thẻ thi cùng bài, giữ nguyên bài khác",()=>{
  const first=pythonCard(mission,"Sai kết quả","hsg","hsg-sprint");
  const second=pythonCard(practiceMissions[1],"Sai kết quả","icpc","icpc-sprint");
  const practice=pythonCard(mission,"Dòng 1 · EOFError","python");
  assert.equal(first.slug,"hsg-sprint-"+mission.id);
  const rows=[first,practice,second];
  assert.deepEqual(updateCards(rows,practice,"remember").map(c=>c.schedule?.stage),[undefined,1,undefined]);
  assert.deepEqual(updateCards(rows,pythonCard(mission,"","python"),"solved").map(c=>c.schedule?.stage),[1,1,undefined]);
});
