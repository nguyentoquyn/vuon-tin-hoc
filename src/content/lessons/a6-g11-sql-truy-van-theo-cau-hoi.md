---
title: "Thực hành SQL: Chuyển câu hỏi thành điều kiện lọc"
summary: "Tin học 11 · SQL: Truy vấn SQL cần xác định bảng, cột kết quả, điều
  kiện lọc và thứ tự. Dữ liệu chuỗi cần dấu nháy; điều kiện số không nên đặt
  nháy nếu cột là số."
grades:
  - 11
topic: Tin học 11 · SQL
keywords:
  - lớp 11
  - Tin học 11 · SQL
  - thực hành
  - bài luyện
  - Kết nối tri thức
---

## Mục tiêu học tập

- Giải thích được trọng tâm của Tin học 11 · SQL.
- Áp dụng kiến thức vào tình huống mới bằng lập luận có thể kiểm tra.
- Tạo được bằng chứng học tập và nêu giới hạn của kết luận.

## Kiến thức trọng tâm

Truy vấn SQL cần xác định bảng, cột kết quả, điều kiện lọc và thứ tự. Dữ liệu chuỗi cần dấu nháy; điều kiện số không nên đặt nháy nếu cột là số.

## Ví dụ có hướng giải

Câu hỏi “lấy mã sách có số trang trên 200” thành `SELECT ma_sach FROM Sach WHERE so_trang > 200;`. Trước khi thêm điều kiện khác, so số hàng nguồn.

## Nhiệm vụ luyện tập

Viết truy vấn chọn tên thành viên đăng ký trước ngày giả lập 2026-03-01, sắp theo ngày tăng dần.

### Gợi ý đáp án

`SELECT ten FROM ThanhVien WHERE ngay_dang_ky < '2026-03-01' ORDER BY ngay_dang_ky ASC;`. Cú pháp kiểu ngày tùy DBMS.

## Tự rà soát

- Điều kiện đúng với cách diễn đạt và số hàng có thể giải thích.
- Câu hỏi, SQL và ảnh kết quả trên dữ liệu giả.
- Cú pháp ngày và dấu phân cách có thể khác giữa hệ quản trị.
