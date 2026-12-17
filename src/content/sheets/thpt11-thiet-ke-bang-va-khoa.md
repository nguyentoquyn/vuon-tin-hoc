---
title: "Tra nhanh – Thiết kế bảng quan hệ và chọn khóa"
summary: Bảng gồm các trường cùng kiểu thông tin và các bản ghi cho từng đối tượng.
grades:
  - 11
topic: Tin học 11 · Cơ sở dữ liệu quan hệ
keywords:
  - lớp 11
  - bảng
  - trường
  - bản ghi
  - khóa chính
  - khóa ngoài
  - quan hệ
lesson: thpt11-thiet-ke-bang-va-khoa
---

## Nhớ nhanh

- Phân biệt được bảng, trường, bản ghi và khóa.
- Chọn được khóa chính duy nhất, ổn định cho một bảng.
- Tổ chức dữ liệu để tránh lặp và liên kết các bảng bằng mã.

## Quy trình

1. Chọn mã không đổi theo tên hoặc vị trí.
2. Đặt một khóa chính cho từng bảng và kiểm tra giá trị trùng/rỗng.
3. Mô tả quan hệ bằng khóa ngoài, rồi tìm dữ liệu lặp để tách bảng.

## Kiểm tra

Với dữ liệu CLB gồm thành viên và hoạt động, đề xuất khóa cho hai bảng và trường nối chúng.

ThanhVien có MaTV làm khóa chính; HoatDong có MaHD; bảng ThamGia có MaTV và MaHD làm khóa ngoài, có thể dùng cặp này làm khóa chính kép nếu mỗi thành viên chỉ đăng ký một lần mỗi hoạt động.

Ôn [Thiết kế bảng quan hệ và chọn khóa](/bai-hoc/thpt11-thiet-ke-bang-va-khoa/).
