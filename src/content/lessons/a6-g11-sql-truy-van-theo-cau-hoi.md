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

- Dùng WHERE để lọc sách theo số trang và thành viên theo ngày đăng ký.
- Dùng ORDER BY để xếp kết quả theo thời gian.
- Phân biệt điều kiện lớn hơn với lớn hơn hoặc bằng tại mốc 200 trang.

## Kiến thức trọng tâm

Truy vấn SQL cần xác định bảng, cột kết quả, điều kiện lọc và thứ tự. Dữ liệu chuỗi cần dấu nháy; điều kiện số không nên đặt nháy nếu cột là số.

## Ví dụ có hướng giải

Câu hỏi “lấy mã sách có số trang trên 200” thành `SELECT ma_sach FROM Sach WHERE so_trang > 200;`. Trong bộ Thư viện xanh, kết quả gồm các mã 2, 4 và 6. Sách mã 3 có đúng 200 trang nên bị loại. Thử thay `>` bằng `>=` rồi kiểm tra lại.

## Nhiệm vụ luyện tập

Viết truy vấn chọn tên thành viên đăng ký trước ngày giả lập 2026-03-01, sắp theo ngày tăng dần.

### Gợi ý đáp án

`SELECT ten FROM ThanhVien WHERE ngay_dang_ky < '2026-03-01' ORDER BY ngay_dang_ky ASC;`. Kết quả theo thứ tự là Phương (20/01) rồi Linh (28/02). Minh đăng ký đúng 01/03 nên không được chọn. SQLite so sánh được các ngày dạng văn bản ở đây vì chúng cùng định dạng YYYY-MM-DD.

## Tự rà soát

- Điều kiện đúng với cách diễn đạt và số hàng có thể giải thích.
- Câu hỏi, SQL và ảnh kết quả trên dữ liệu giả.
- Cú pháp ngày và dấu phân cách có thể khác giữa hệ quản trị.
