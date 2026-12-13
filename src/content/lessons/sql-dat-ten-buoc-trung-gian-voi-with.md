---
title: "Đặt tên kết quả trung gian trong một truy vấn SQL"
summary: "Tách dữ liệu nguồn và bước tính trung gian bằng câu WITH có phạm vi trong truy vấn."
grades: [10]
topic: "Chia truy vấn thành các bước WITH"
keywords: ["lớp 10","SQL","WITH","CTE","truy vấn trung gian"]
---

## Mục tiêu

- Viết một biểu thức bảng có tên để tái sử dụng cột vừa tính.
- Đọc phạm vi hoạt động của tên vừa khai báo.

## Giải thích

Một biểu thức bảng chung có thể đặt ở đầu câu bằng `WITH ten AS (...)`. Đặt tên rõ ý nghĩa rồi đọc tên này ở câu truy vấn phía sau. Nếu có nhiều bước, ngăn các biểu thức bằng dấu phẩy. Ở đây bước thứ nhất khai báo dữ liệu nhỏ, bước thứ hai tính giá trị rồi truy vấn cuối chọn hàng cần xem. Các tên chỉ dùng trong câu lệnh ấy.

## Ví dụ

~~~sql
WITH cong_viec(ma, ngay, gio) AS (VALUES ('A', 2, 4), ('B', 1, 3)),
  thoi_luong AS (
    SELECT ma, ngay * gio AS tong_gio FROM cong_viec
  )
SELECT ma, tong_gio FROM thoi_luong WHERE tong_gio >= 5;
~~~

Hàng A có 8 giờ và xuất hiện trong kết quả.

## Luyện tập

1. Muốn xem tất cả hàng trung gian để dò lỗi, viết lại câu SELECT cuối thế nào?
2. Tên `thoi_luong` có tự xuất hiện như bảng lưu lâu dài sau khi truy vấn kết thúc không?

### Đáp án gợi ý

1. `SELECT ma, tong_gio FROM thoi_luong;` ngay sau phần `WITH`.
2. Không có bảng lưu lâu dài từ cú pháp này. Tên dùng trong phạm vi câu lệnh chứa `WITH`.

Xem [cheatsheet của bài](/cheatsheet/sql-dat-ten-buoc-trung-gian-voi-with/).
