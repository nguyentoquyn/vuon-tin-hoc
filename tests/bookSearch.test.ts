import assert from "node:assert/strict";
import {test} from "node:test";
import {bookQuery,searchBooks,bookHash} from "../src/lib/schoolShelf.ts";
import {upperBooks} from "../src/data/sgkUpper.ts";
import {primaryBooks} from "../src/data/sgkPrimary.ts";

const books=[...primaryBooks,...upperBooks];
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
