---
title: "Lưu bản chụp kết quả truy vấn vào một bảng mới"
summary: "Dùng CREATE TABLE AS SELECT trong SQLite để giữ dữ liệu đã chọn ở thời điểm tạo."
grades: [10]
topic: "Bảng bản chụp từ kết quả truy vấn"
keywords: ["lớp 10","SQL","SQLite","CREATE TABLE AS SELECT","bản chụp"]
---

## Mục tiêu

- Lưu một lần tập hàng đã lọc vào bảng khác.
- Xác định phần dữ liệu nào tự thay đổi khi bảng nguồn đổi.

## Giải thích

SQLite có thể tạo bảng từ kết quả một truy vấn bằng `CREATE TABLE ten AS SELECT ...`. Bảng mới chứa hàng đã đọc ở thời điểm lệnh chạy. Thay bảng nguồn sau đó không tự đổi bảng mới. Các ràng buộc của bảng nguồn như khóa chính và khóa ngoại không được tạo lại bằng cú pháp này. Đặt tên rõ ngày hoặc đợt chốt để biết bản chụp được dùng cho việc gì. [Tài liệu SQLite về CREATE TABLE AS](https://www.sqlite.org/lang_createtable.html#createtabas).

## Ví dụ

~~~sql
CREATE TABLE kho(ma TEXT PRIMARY KEY, so_luong INTEGER);
INSERT INTO kho VALUES ('BUT', 8), ('VO', 11);
CREATE TABLE bao_cao AS
SELECT ma, so_luong FROM kho WHERE so_luong < 10;
UPDATE kho SET so_luong = 3 WHERE ma = 'BUT';
SELECT ma, so_luong FROM bao_cao;
~~~

Bảng `bao_cao` vẫn chứa một hàng BUT, 8.

## Luyện tập

1. Sau UPDATE, bảng `kho` có số lượng BUT bao nhiêu?
2. Cột `ma` trong bảng `bao_cao` có tự giữ ràng buộc khóa chính của nguồn không?

### Đáp án gợi ý

1. `3`.
2. Không. Nếu bảng đích cần khóa chính, khai báo cấu trúc đích riêng trước rồi chèn kết quả vào.

Xem [cheatsheet của bài](/cheatsheet/sql-tao-ban-chup-ket-qua-bang-create-table-as/).
