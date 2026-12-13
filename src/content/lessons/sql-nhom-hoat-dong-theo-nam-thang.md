---
title: "Nhóm hoạt động theo năm và tháng trong SQLite"
summary: "Rút khóa tháng từ ngày đầy đủ rồi đếm số hoạt động ở mỗi năm tháng."
grades: [10]
topic: "Gom số liệu theo tháng có kèm năm"
keywords: ["lớp 10","SQL","strftime","GROUP BY","tháng"]
---

## Mục tiêu

- Tạo khóa nhóm năm tháng từ ngày ở dạng chuẩn.
- Giải thích vì sao tháng giống nhau ở hai năm cần hai nhóm riêng.

## Giải thích

Trong SQLite, `strftime('%Y-%m', ngay)` cho chuỗi năm và tháng từ giá trị ngày hợp lệ. Gom nhóm theo khóa này để các ngày trong cùng tháng nằm chung. Giữ cả năm giúp không gộp tháng cùng số ở các năm khác nhau. Các ngày sai định dạng cần được kiểm trước để kết quả không có nhóm chưa biết ngoài dự kiến. [Tài liệu SQLite về strftime](https://www.sqlite.org/lang_datefunc.html).

## Ví dụ

~~~sql
WITH hoat_dong(ngay) AS (
  VALUES ('2026-11-02'), ('2027-11-04'), ('2027-11-20')
)
SELECT strftime('%Y-%m', ngay) AS thang, COUNT(*) AS so_luot
FROM hoat_dong GROUP BY thang ORDER BY thang;
~~~

`2026-11` có 1 lượt và `2027-11` có 2 lượt.

## Luyện tập

1. Thêm `2027-12-01` tạo một hàng kết quả nào?
2. Điều gì thay đổi nếu chỉ dùng `'%m'` làm khóa nhóm với dữ liệu ví dụ?

### Đáp án gợi ý

1. Khóa `2027-12` có 1 lượt.
2. Ba ngày tháng 11 ở hai năm bị gộp thành một hàng có 3 lượt.

Xem [cheatsheet của bài](/cheatsheet/sql-nhom-hoat-dong-theo-nam-thang/).
