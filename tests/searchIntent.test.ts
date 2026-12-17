import assert from "node:assert/strict";
import {test} from "node:test";
import {searchIntent} from "../src/lib/searchIntent.ts";

test("Tách loại học liệu và lớp, giữ từ khóa có nghĩa", () => {
  assert.deepEqual(searchIntent("Em muốn xem mô phỏng về tìm kiếm nhị phân lớp 10!"), {
    text: "tim kiem nhi phan", kind: "Mô phỏng", grade: "10"
  });
  assert.deepEqual(searchIntent("tim giup minh cheat sheet C++ khoi 11"), {
    text: "c++", kind: "Cheatsheet", grade: "11"
  });
  assert.deepEqual(searchIntent("Tin học lớp 5: trò chơi xếp lệnh về đích"), {
    text: "xep lenh ve dich", kind: "Trò chơi", grade: "5"
  });
  assert.deepEqual(searchIntent("bai hoc A* lop12"), {text:"a*",kind:"Bài học",grade:"12"});
  assert.deepEqual(searchIntent("Mô phỏng về đồ thị"), {text:"do thi",kind:"Mô phỏng"});
  assert.deepEqual(searchIntent("Mình muốn học về vòng lặp Tin học lớp10"), {text:"vong lap",grade:"10"});
  assert.deepEqual(searchIntent("Học máy là gì?"), {text:"hoc may"});
});

test("Không nhầm chủ đề hoặc số trong bài với điều hướng", () => {
  for(const q of ["hoc may", "can bang cay", "to mau do thi", "bai toan tim duong", "tim kiem", "co so 10", "bai 11 trang 12", "lop 10-12", "lop 10 va lop 11", "sql", "python", "lop 13"]) {
    assert.deepEqual(searchIntent(q), {text:q});
  }
});

test("Ưu tiên đường dẫn công cụ khi có hành động cụ thể", () => {
  for(const [q,tool] of [
    ["chạy thử mã Python", "/san-choi-python/"],
    ["bai tap Python lop 10", "/luyen-python/"],
    ["sua loi python", "/phong-kham/"],
    ["thi thử HSG", "/thi-thu/"],
    ["đoán kết quả python", "/doc-ma/"],
    ["Thực hành truy vấn SQL", "/sql-studio/"],
    ["mô phỏng mạch logic", "/logic-studio/"],
    ["vẽ đồ thị", "/mo-phong/phong-thi-nghiem/"],
    ["SGK Tin 10 bài 16", "/chuong-trinh/sgk/"],
    ["Chơi game", "/game/"],
  ]) assert.equal(searchIntent(q).tool,tool,q);
});
