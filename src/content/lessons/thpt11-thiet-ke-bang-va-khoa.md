---
title: Thiết kế bảng quan hệ và chọn khóa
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
---

## Sau bài này

- Phân biệt được bảng, trường, bản ghi và khóa.
- Chọn được khóa chính duy nhất, ổn định cho một bảng.
- Tổ chức dữ liệu để tránh lặp và liên kết các bảng bằng mã.

## Ý tưởng chính

Bảng gồm các trường cùng kiểu thông tin và các bản ghi cho từng đối tượng. Khóa chính nhận diện một bản ghi; tên người hoặc tên sách thường không ổn định/duy nhất. Khóa ngoài lưu giá trị tham chiếu khóa chính của bảng khác. Tách dữ liệu lặp ra thành bảng riêng giúp sửa một nơi thay vì nhiều bản sao.

## Ví dụ

Bảng Sach có MaSach, TenSach; bảng LuotMuon có MaLuot, MaSach, NgayMuon. MaSach trong LuotMuon tham chiếu Sach.MaSach, nên một sách có thể xuất hiện ở nhiều lượt mượn.

## Thực hành

Với dữ liệu CLB gồm thành viên và hoạt động, đề xuất khóa cho hai bảng và trường nối chúng.

## Gợi ý kiểm tra

ThanhVien có MaTV làm khóa chính; HoatDong có MaHD; bảng ThamGia có MaTV và MaHD làm khóa ngoài, có thể dùng cặp này làm khóa chính kép nếu mỗi thành viên chỉ đăng ký một lần mỗi hoạt động.
