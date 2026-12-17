---
title: "Tra nhanh – Truy xuất dữ liệu qua liên kết các bảng"
summary: JOIN kết hợp các bảng bằng điều kiện nối, thường là khóa chính và khóa ngoài.
grades:
  - 11
topic: Tin học 11 · SQL và cơ sở dữ liệu quan hệ
keywords:
  - lớp 11
  - SQL
  - JOIN
  - liên kết bảng
  - khóa ngoài
  - truy vấn
lesson: thpt11-ket-noi-bang-sql
---

## Nhớ nhanh

- Giải thích được vì sao cần nối bảng theo trường liên quan.
- Đọc được truy vấn JOIN cơ bản.
- Kiểm tra được kết quả nối, kể cả dòng không có dữ liệu ghép.

## Quy trình

1. Xác định hai bảng và cặp khóa trước khi viết JOIN.
2. Kiểm tra mỗi bên có bao nhiêu dòng cho một khóa.
3. So số dòng kết quả và thử một trường hợp không khớp.

## Kiểm tra

Nêu khóa dùng để nối ThanhVien với DangKy và dự đoán khác nhau giữa INNER JOIN và LEFT JOIN khi thành viên chưa đăng ký hoạt động nào.

Nối ThanhVien.MaTV = DangKy.MaTV. INNER JOIN bỏ thành viên không có dòng đăng ký; LEFT JOIN vẫn giữ thành viên đó với các cột đăng ký rỗng.

Ôn [Truy xuất dữ liệu qua liên kết các bảng](/bai-hoc/thpt11-ket-noi-bang-sql/).
