---
title: "Đọc cấu trúc một bảng SQLite từ table_info"
summary: "Kiểm kê tên cột, kiểu khai báo và cột khóa chính trước khi viết truy vấn."
grades: [10]
topic: "Tra cứu cột của bảng SQLite"
keywords: ["lớp 10","SQLite","PRAGMA","table_info","cấu trúc bảng"]
---

## Mục tiêu

- Đọc cột `name`, `type` và `pk` trong thông tin bảng.
- Phân biệt thứ tự hiển thị cột với vị trí cột trong khóa chính.

## Giải thích

`PRAGMA table_info(ten_bang)` trả thông tin các cột thường của một bảng SQLite. `name` là tên, `type` là kiểu khai báo. `pk` bằng 0 cho cột ngoài khóa chính và bằng 1, 2 hoặc tiếp theo theo thứ tự của cột trong khóa. Lệnh này đọc cấu trúc bảng. Dùng `table_xinfo` nếu cần xem thêm cột ẩn hoặc cột sinh của SQLite. [Tài liệu SQLite về table_info](https://www.sqlite.org/pragma.html#pragma_table_info).

## Ví dụ

~~~sql
CREATE TABLE hang (
  nhan TEXT NOT NULL,
  ma TEXT PRIMARY KEY,
  so_luong INTEGER
);
PRAGMA table_info(hang);
~~~

Cột `ma` đứng thứ hai trong khai báo nhưng có `pk = 1` vì là cột đầu và duy nhất của khóa chính.

## Luyện tập

1. Kiểu khai báo nào được liệt kê cho `so_luong`?
2. Nếu trong bảng gồm khóa chính hai cột một trường có `pk = 2`, số này cho biết điều gì?

### Đáp án gợi ý

1. `INTEGER`.
2. Trường là thành phần thứ hai của khóa chính. Số này không biểu thị vị trí của nó trong bảng.

Xem [cheatsheet của bài](/cheatsheet/sqlite-doc-cau-truc-bang-bang-pragma-table-info/).
