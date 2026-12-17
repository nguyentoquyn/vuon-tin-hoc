import {test} from "node:test";
import assert from "node:assert/strict";
import {primaryBooks} from "../src/data/sgkPrimary.ts";
import {middleBooks} from "../src/data/sgkMiddle.ts";
import {upperBooks} from "../src/data/sgkUpper.ts";
import {bookHash,grades,items,locate,onPage,searchBooks} from "../src/lib/schoolShelf.ts";
import {isBookPosition} from "../src/lib/bookPosition.ts";

const books=[...primaryBooks,...middleBooks,...upperBooks];
test("Kết nối tri thức · mục lục, địa chỉ bài và các khoảng trang in",()=>{
  assert.deepEqual([...new Set(books.map(b=>b.grade))],grades);
  const positions=new Set<string>();
  for(const book of books){
    assert(book.chapters.every(c=>c.title&&c.lessons.length));
    const list=items(book);
    for(const [index,{lesson}] of list.entries()){
      const hash=bookHash(book,lesson);
      assert(isBookPosition(hash),hash);
      assert(!positions.has(hash),hash);
      positions.add(hash);
      assert(lesson.slugs.length||lesson.sheets?.length||lesson.task,hash);
      const match=locate(books,hash);
      assert.equal(match.book,book);
      assert.equal(match.index,index,hash);
      assert(!match.missing);
      assert(lesson.page&&onPage(lesson,lesson.page));
      if(index+1<list.length)assert.equal(lesson.endPage!+1,list[index+1].lesson.page,hash);
      for(let n=lesson.page;n<=(lesson.endPage??lesson.page);n++){
        assert.equal(list.findIndex(r=>onPage(r.lesson,n)),index,hash);
      }
    }
  }
  assert.equal(positions.size,372);
});
test("Tra theo số bài, lớp, trang, nhánh sách và bài tự chọn",()=>{
  assert.equal(searchBooks(books,"lớp 10 bài 16 Python")[0].lesson.page,86);
  assert.equal(searchBooks(books,"tin hoc 10 trang 88")[0].lesson.number,"16");
  assert.equal(searchBooks(books,"lớp 5 bài 8").length,2);
  assert.equal(searchBooks(books,"lớp 5 bài 8b").length,1);
  assert.deepEqual(searchBooks(books,"Tin học 11 bài 14").filter(r=>!r.book.id.includes("chuyen-de")).map(r=>r.lesson.page),[69,69]);
  assert.equal(locate(books,"#lop=3&trang=999").missing,true);
  assert(!isBookPosition("#lop=3&sach=tin-3&chuong=1&bai=1&url=/"));
});
