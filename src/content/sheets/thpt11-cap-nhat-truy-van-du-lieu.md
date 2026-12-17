---
title: "Tra nhanh – Lọc và cập nhật dữ liệu theo điều kiện trong SQL"
summary: Truy vấn SELECT lấy các dòng cần xem; WHERE giới hạn điều kiện, ORDER
  BY sắp thứ tự.
grades:
  - 11
topic: Tin học 11 · Truy vấn cơ sở dữ liệu
keywords:
  - lớp 11
  - SQL
  - SELECT
  - INSERT
  - UPDATE
  - DELETE
  - WHERE
lesson: thpt11-cap-nhat-truy-van-du-lieu
---

## Nhớ nhanh

- Đọc được truy vấn lọc dữ liệu theo điều kiện.
- Thêm hoặc sửa bản ghi trên bộ dữ liệu thực hành.
- Kiểm tra điều kiện WHERE trước thao tác cập nhật/xóa.

## Quy trình

1. Chạy truy vấn đọc để xem đúng các dòng cần thay đổi.
2. Sao lưu hoặc làm trên bản sao, rồi dùng điều kiện khóa chính.
3. Kiểm tra số dòng bị tác động và đọc lại kết quả sau cập nhật.

## Kiểm tra

Viết truy vấn giả lập để tìm các thiết bị đang bảo trì và nêu cách kiểm tra trước khi sửa trạng thái.

SELECT MaTB, TenTB FROM ThietBi WHERE TrangThai = “Bảo trì”; trước UPDATE cần chạy cùng điều kiện và đếm số dòng. Tên chuỗi trong SQL thật thường đặt trong dấu nháy đơn; cú pháp cụ thể phụ thuộc hệ quản trị.

Ôn [Cập nhật và truy vấn dữ liệu có điều kiện](/bai-hoc/thpt11-cap-nhat-truy-van-du-lieu/).
