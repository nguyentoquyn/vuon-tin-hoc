---
title: "Lọc và cập nhật dữ liệu theo điều kiện trong SQL"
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
---

## Sau bài này

- Đọc được truy vấn lọc dữ liệu theo điều kiện.
- Thêm hoặc sửa bản ghi trên bộ dữ liệu thực hành.
- Kiểm tra điều kiện WHERE trước thao tác cập nhật/xóa.

## Ý tưởng chính

Truy vấn SELECT lấy các dòng cần xem; WHERE giới hạn điều kiện, ORDER BY sắp thứ tự. INSERT thêm dòng, UPDATE sửa dòng và DELETE xóa dòng. Một điều kiện thiếu hoặc quá rộng có thể làm thay đổi toàn bộ bảng, vì vậy hãy thử SELECT cùng điều kiện trên bản sao trước khi ghi.

## Ví dụ

Muốn đánh dấu thiết bị mã TB07 đang bảo trì, lọc SELECT theo MaTB = TB07 để chắc chỉ có một dòng. Sau đó mới cập nhật trạng thái trên tệp thực hành; không thử lệnh xóa trên dữ liệu thật.

## Thực hành

Viết truy vấn giả lập để tìm các thiết bị đang bảo trì và nêu cách kiểm tra trước khi sửa trạng thái.

## Gợi ý kiểm tra

SELECT MaTB, TenTB FROM ThietBi WHERE TrangThai = “Bảo trì”; trước UPDATE cần chạy cùng điều kiện và đếm số dòng. Tên chuỗi trong SQL thật thường đặt trong dấu nháy đơn; cú pháp cụ thể phụ thuộc hệ quản trị.
