import test from "node:test";
import assert from "node:assert/strict";
import {assessDraft} from "../src/lib/teachAssessment.ts";

const card={title:"Đồ thị",slug:"bfs",question:"BFS dùng cấu trúc nào?",
  answer:"BFS dùng hàng đợi để duyệt các đỉnh theo từng lớp."};

test("Giảng lại nhận biết đồng nghĩa, cách gõ không dấu và gợi mở ý thiếu",()=>{
  const partial=assessDraft(card,"BFS dùng FIFO");
  assert.equal(partial.status,"partial");
  assert(partial.matched.includes("Hàng đợi"));
  assert(partial.missing.includes("Duyệt theo lớp"));
  assert(!partial.hint.includes(card.answer));
  assert.equal(assessDraft(card,"queue, duyet theo tung lop").status,"covered");
  assert.equal(assessDraft({...card,answer:"Hàng đợi."},"queue").status,"covered");
  assert.deepEqual(assessDraft({...card,answer:"Hàng đợi ưu tiên."},"priority queue").matched,["Hàng đợi ưu tiên"]);
  assert.equal(assessDraft({...card,answer:"Hàng đợi."},"priority queue").status,"uncertain");
});

test("Phát hiện cấu trúc ngược, phủ định và câu chưa đủ căn cứ",()=>{
  for(const text of ["BFS dùng stack","BFS không dùng hàng đợi"])
    assert.equal(assessDraft(card,text).status,"conflict");
  for(const text of ["",card.question,"queueing","???"])
    assert.equal(assessDraft(card,text).status,"uncertain");
  assert.equal(assessDraft({...card,answer:"Hàng đợi, a = b + 1"},"queue, a = b - 1").status,"uncertain");
});

test("Giữ nguyên dấu, thứ tự và ngắt dòng khi đối chiếu kết quả Python",()=>{
  const example={...card,answer:"Kết quả mẫu\n-2\n4\n\nCộng từng cặp."};
  assert.equal(assessDraft(example,"-2\r\n4").status,"covered");
  for(const text of ["2\n4","4\n-2","-2 4"])
    assert.equal(assessDraft(example,text).status,"conflict");
});

test("Gợi ý tình huống dãy rỗng khi chỉ trả lời được chỉ số cuối",()=>{
  const index={...card,answer:"Chỉ số cuối là n − 1 với n > 0. Dãy rỗng không có chỉ số hợp lệ."};
  assert.deepEqual(assessDraft(index,"n - 1").missing,["Dãy rỗng"]);
  assert.equal(assessDraft(index,"n + 1").status,"conflict");
  assert.equal(assessDraft(index,"n - 1. Nếu rỗng thì không có vị trí nào.").status,"covered");
});

test("Chấp nhận cách nói tương đương về thứ tự lấy phần tử và duyệt BFS",()=>{
  for(const text of ["Đến trước thì được lấy ra trước, duyệt từng tầng","queue, level by level","FIFO, duyệt theo khoảng cách tăng dần từ đỉnh nguồn"])
    assert.equal(assessDraft(card,text).status,"covered",text);
  assert.equal(assessDraft(card,"Vào sau thì lấy ra trước, duyệt từng tầng").status,"conflict");
});
