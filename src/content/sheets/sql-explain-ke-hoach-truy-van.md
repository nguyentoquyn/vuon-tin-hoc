---
title: "Tra nhanh – EXPLAIN trong SQL"
summary: "Xem các bước hệ quản trị dự định dùng cho một truy vấn."
grades: [11]
topic: "Phân tích và tối ưu truy vấn cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "query plan"]
lesson: "sql-explain-ke-hoach-truy-van"
---

## Đọc kế hoạch

- Quét bảng: đọc các hàng của bảng.
- Tìm theo chỉ mục: dùng cấu trúc tra cứu; không tự động luôn nhanh hơn.
- Kết hợp/lọc: xem thứ tự và số hàng ước lượng.
- Cú pháp `EXPLAIN` tùy hệ quản trị.
- Đánh giá bằng cùng dữ liệu và phép đo; không suy ra chỉ từ tên thao tác.

Ôn [bài Đọc kế hoạch truy vấn bằng EXPLAIN](/bai-hoc/sql-explain-ke-hoach-truy-van/).
