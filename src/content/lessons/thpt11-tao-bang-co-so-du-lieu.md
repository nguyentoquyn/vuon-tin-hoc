---
title: Tạo cơ sở dữ liệu nhỏ từ lược đồ bảng
summary: Trình tự tạo một CSDL nhỏ là xác định bảng, tên trường, kiểu dữ liệu,
  khóa và các ràng buộc trước khi nhập dữ liệu.
grades:
  - 11
topic: Tin học 11 · Thực hành cơ sở dữ liệu
keywords:
  - lớp 11
  - tạo cơ sở dữ liệu
  - lược đồ
  - bảng
  - kiểu dữ liệu
  - khóa chính
---

## Sau bài này

- Chuyển lược đồ đơn giản thành các bảng có trường phù hợp.
- Chỉ định khóa chính và kiểu dữ liệu cơ bản.
- Nhập dữ liệu mẫu và kiểm tra ràng buộc.

## Ý tưởng chính

Trình tự tạo một CSDL nhỏ là xác định bảng, tên trường, kiểu dữ liệu, khóa và các ràng buộc trước khi nhập dữ liệu. Tên nút và kiểu dữ liệu có thể khác giữa hệ quản trị, nhưng nguyên tắc nhất quán vẫn giống nhau. Dùng dữ liệu tổng hợp trong thực hành và lưu bản làm trong thư mục riêng.

## Ví dụ

Bảng ThietBi có MaTB kiểu văn bản ngắn, TenTB kiểu văn bản và NamMua kiểu số nguyên. MaTB được đặt khóa chính; thử nhập hai dòng cùng MaTB để xem hệ quản trị từ chối trùng.

## Thực hành

Viết lược đồ cho bảng LopHoc gồm mã lớp, tên lớp và năm học; chọn khóa, kiểu dữ liệu và một ràng buộc hợp lí.

## Gợi ý kiểm tra

LopHoc(MaLop, TenLop, NamHoc), MaLop là khóa chính; TenLop là văn bản; NamHoc là số nguyên trong phạm vi phù hợp. Có thể ràng buộc không để trống MaLop và NamHoc.
