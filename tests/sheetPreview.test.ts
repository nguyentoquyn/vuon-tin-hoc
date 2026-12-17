import {test} from "node:test";
import assert from "node:assert/strict";
import {sheetPreview} from "../src/lib/sheetPreview.ts";

test("Phiếu trong bài giữ trọn nhóm đầu, cả công thức và từ nhấn mạnh",()=>{
  assert.deepEqual(sheetPreview("## Ô giữa\r\n\r\n- **Chỉ số** bắt đầu ở `0`.\r\n- Giữ `a < b`.\r\n\r\n## Khác\n- X"),{
    heading:"Ô giữa",rows:[["","**Chỉ số**"," bắt đầu ở ","`0`","."],["Giữ ","`a < b`","."]]
  });
});
test("Không cắt bảng, mã, nhóm quá dài hoặc danh sách lồng nhau để làm phiếu",()=>{
  for(const text of ["| A | B |","~~~python\n- x\n~~~","- a\n  - b","- [a](/b)","- a\n".repeat(7)]){
    assert.equal(sheetPreview("## Mục\n"+text),undefined);
  }
});
