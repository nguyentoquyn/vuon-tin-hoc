import assert from "node:assert/strict";
import test from "node:test";
import {answerKey,recallLine} from "../src/lib/inlineRecall.ts";
import {miniModel,summary} from "../src/lib/inlineModels.ts";

test("Nhớ lại dùng đúng nguyên văn và không tách định danh",()=>{
  const sentence="Đường đi ngắn nhất có thể đi qua một đỉnh trung gian.";
  const row=recallLine(sentence,["đường đi"]);
  assert.ok(row);
  assert.equal(row.before+row.word+row.after,sentence);
  assert.equal(answerKey(" duong   di "),answerKey(row.word));
  assert.equal(recallLine("Biến user_id chứa thông tin cần dùng cho thao tác sau.",["user"]),null);
  assert.equal(recallLine("Thử nhập email vào ô email rồi kiểm tra kết quả hiển thị.",["email"]),null);
  assert.equal(recallLine(sentence,["lớp 10"]),null);
});
test("Mẫu dữ liệu không làm thay đổi dãy nguồn và không chia cho 0",()=>{
  const source=[12,8,10];
  assert.deepEqual(summary(source),{sum:30,mean:10,median:10});
  assert.deepEqual(source,[12,8,10]);
  assert.equal(summary([1,3,10,30])?.median,6.5);
  assert.equal(summary([]),null);
  assert.ok(miniModel("phan-tich-du-lieu-csv"));
  assert.equal(miniModel("kiem-hang-tieu-de-khi-mo-tep-csv"),null);
});
