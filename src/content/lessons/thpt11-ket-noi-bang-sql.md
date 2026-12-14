---
title: Truy xuất dữ liệu qua liên kết các bảng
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
---

## Sau bài này

- Giải thích được vì sao cần nối bảng theo trường liên quan.
- Đọc được truy vấn JOIN cơ bản.
- Kiểm tra được kết quả nối, kể cả dòng không có dữ liệu ghép.

## Ý tưởng chính

JOIN kết hợp các bảng bằng điều kiện nối, thường là khóa chính và khóa ngoài. INNER JOIN giữ các cặp khớp; LEFT JOIN còn giữ mọi dòng phía trái và điền giá trị rỗng ở phần chưa có đối tác. Điều kiện nối sai có thể nhân dòng hoặc ghép nhầm dữ liệu.

## Ví dụ

Bảng DangKy(MaTV, MaHD) nối với ThanhVien(MaTV, HoTen) để xem tên thành viên. Nếu MaTV trong DangKy không duy nhất, một lượt đăng ký có thể tạo nhiều dòng kết quả.

## Thực hành

Nêu khóa dùng để nối ThanhVien với DangKy và dự đoán khác nhau giữa INNER JOIN và LEFT JOIN khi thành viên chưa đăng ký hoạt động nào.

## Gợi ý kiểm tra

Nối ThanhVien.MaTV = DangKy.MaTV. INNER JOIN bỏ thành viên không có dòng đăng ký; LEFT JOIN vẫn giữ thành viên đó với các cột đăng ký rỗng.
