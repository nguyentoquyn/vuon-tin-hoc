import test from "node:test";
import assert from "node:assert/strict";
import {reasoningChecks} from "../src/lib/teachReasoning.ts";

const states=(ref:string,draft:string)=>reasoningChecks(ref,draft).map(c=>c.state);

test("Dijkstra kiểm tra dấu của trọng số, không suy từ từ khóa chung",()=>{
  const ref="Các cạnh phải có trọng số không âm.";
  assert.deepEqual(states(ref,"Mọi trọng số ≥ 0"),["matched"]);
  assert.deepEqual(states(ref,"Không có cạnh âm"),["matched"]);
  assert.deepEqual(states(ref,"Cho phép cạnh âm"),["conflict"]);
  assert.deepEqual(states(ref,"Không cho phép cạnh âm"),["matched"]);
  assert.deepEqual(states(ref,"Dùng hàng đợi ưu tiên."),["missing"]);
  assert.deepEqual(states("Nghiệm nguyên không âm","Cạnh âm"),[]);
});

test("Ba lô 0/1 yêu cầu cả chiều duyệt và lý do",()=>{
  const ref="Ba lô 0/1 duyệt sức chứa giảm dần để không chọn lại một món.";
  assert.deepEqual(states(ref,"Duyệt W giảm"),["matched","missing"]);
  assert.deepEqual(states(ref,"duyet nguoc de tranh dung lai vat"),["matched","matched"]);
  assert.deepEqual(states(ref,"Duyệt W tăng dần"),["conflict","missing"]);
  assert.deepEqual(states("Để trạng thái của món hiện tại không bị dùng lại trong cùng lượt.","Mỗi món chọn tối đa một lần"),["matched"]);
});

test("Tìm nhị phân tách điều kiện sắp xếp khỏi lập luận bất biến",()=>{
  const ref="Tìm kiếm nhị phân trên dãy đã sắp xếp, đáp án luôn nằm trong đoạn đang xét.";
  assert.deepEqual(states(ref,"Dãy không giảm"),["matched","missing"]);
  assert.deepEqual(states(ref,"Dãy tăng nên không bỏ sót đáp án."),["matched","matched"]);
  assert.deepEqual(states(ref,"Không cần sắp xếp."),["conflict","missing"]);
});

test("Tham lam cần nêu giá trị mục tiêu sau khi đổi",()=>{
  const ref="Lập luận trao đổi cho thấy phương án vẫn tối ưu.";
  assert.deepEqual(states(ref,"Đổi chỗ hai phần tử"),["matched","missing"]);
  assert.deepEqual(states(ref,"Hoán đổi mà không làm tăng chi phí."),["matched","matched"]);
  assert.deepEqual(states("Đổi chỗ hai phần tử bằng biến tạm","Đổi chỗ"),[]);
  assert.deepEqual(states(ref,"a".repeat(8001)),[]);
});
