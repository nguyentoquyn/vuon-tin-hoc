import assert from "node:assert/strict";
import {test} from "node:test";
import {bookQuery,searchBooks,bookHash,bookRecovery,locate} from "../src/lib/schoolShelf.ts";
import {schoolResults} from "../src/lib/searchTools.ts";
import {upperBooks} from "../src/data/sgkUpper.ts";
import {primaryBooks} from "../src/data/sgkPrimary.ts";
import {middleBooks} from "../src/data/sgkMiddle.ts";

const books=[...primaryBooks,...middleBooks,...upperBooks];
test("Tra thuật toán trong SGK giữ nguyên lớp và chương",()=>{
  const bfs=positions("SGK 12 KHMT BFS");
  assert.equal(bfs.length,1);
  assert.match(bfs[0],/tin-12-chuyen-de-cs&chuong=3/);
  assert.deepEqual(positions("Tin 12 CS chương III duyệt theo chiều rộng"),bfs);
  assert.deepEqual(positions("SGK 12 ICT BFS"),[]);
  assert.deepEqual(positions("SGK 12 chương II BFS"),[]);
  assert.deepEqual(positions("SGK 7 binary search"),positions("Tin 7 tìm kiếm nhị phân"));
  assert.equal(positions("SGK 7 binary search").length,1);
  assert.deepEqual(positions("Tin 10 chương V trang 88"),positions("Tin 10 bài 16"));
});

test("Trang chưa xác minh không được suy diễn hoặc chuyển sang sách khác",()=>{
  const rows=schoolResults({books,links:{}},"Tin 10 trang 88");
  assert.equal(rows.length,1);
  assert.match(rows[0].subtitle,/Ch. 5 · Tr. 86/);
  assert.deepEqual(schoolResults({books,links:{}},"Tin 10 trang 88","11"),[]);
  for(const input of ["Tin 11 KHMT trang 999","Chuyên đề 12 CS trang 999"]){
    assert.deepEqual(positions(input),[]);
    const link=new URL(bookRecovery(input).href,"https://example.org");
    assert.doesNotMatch(link.hash,/trang=|bai=/);
    assert.equal(locate(books,link.hash).book.id,input.startsWith("Tin")?"tin-11-cs":"tin-12-chuyen-de-cs");
  }
  assert.equal(bookRecovery("trang 999","7").href,"/chuong-trinh/sgk/#lop=7");
  assert.equal(bookRecovery("lớp 99 trang 999").href,"/chuong-trinh/sgk/");
});
function positions(input:string){
  assert(bookQuery(input),input);
  return searchBooks(books,input).map(({book,lesson})=>bookHash(book,lesson));
}

test("Tên sách, định hướng, chương và số trang in",()=>{
  const expected=["#lop=11&sach=tin-11-cs&chuong=4&bai=14"];
  assert.deepEqual(positions("KNTT Tin 11 KHMT tr. 69"),expected);
  assert.deepEqual(positions("Sách giáo khoa Tin học lớp 11 định hướng Khoa học máy tính chủ đề 4 bài 14"),expected);
  assert.deepEqual(positions("Chuyên đề học tập Tin học 10 · Tin học ứng dụng, chương 2, bài 1"),
    ["#lop=10&sach=tin-10-chuyen-de-ict&chuong=2&bai=1"]);
  assert.equal(positions("chuyên đề 10 THƯD bài 1").length,3);
  assert.equal(positions("SGK lớp 5 bài 8 B").length,1);
});

test("Câu hỏi tự nhiên và lỗi gõ vẫn giữ nguyên bộ lọc số",()=>{
  const expected=["#lop=10&sach=tin-10&chuong=5&bai=16"];
  for(const query of ["Cho em tìm bài số 16 trong sách Tin học lớp 10",
    "Lớp 10 trang 88 thuộc bài nào?", "Kết nối tri thức với cuộc sống Tin 10 trnag 88",
    "abi 16 lớp 10 pyhton","mở bài 16 Tin 10 pythn","tin 10 bài 16 pyxhon"]){
    assert.deepEqual(positions(query),expected,query);
  }
  for(const invalid of ["lớp 10 bài 16 trang 69","lớp 13 bài 16","lớp 10 chương 2 bài 16"]){
    assert.deepEqual(positions(invalid),[]);
  }
  for(const ordinary of ["tìm kiếm nhị phân","lập trình lớp 10","trang web","ô B1","cấu trúc dữ liệu"]){
    assert(!bookQuery(ordinary));
  }
});
