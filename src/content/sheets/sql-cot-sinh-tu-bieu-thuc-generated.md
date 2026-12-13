---
title: "Tra nhanh · Cột sinh của SQLite"
summary: "Đặt biểu thức dẫn xuất trong lược đồ và chọn cách tính khi đọc hoặc ghi."
grades: [11]
topic: "Thiết kế cột dẫn xuất trong cơ sở dữ liệu"
keywords: ["lớp 11", "SQLite", "generated column", "VIRTUAL", "STORED"]
lesson: "sql-cot-sinh-tu-bieu-thuc-generated"
---

## Tra nhanh

- Xác định giá trị có thể tính từ cùng một dòng.
- Khai báo `GENERATED ALWAYS AS (biểu_thức)`.
- Ghi dữ liệu vào các cột nguồn.
- `VIRTUAL` tính khi cần đọc cột.
- `STORED` tính và lưu khi ghi dòng.
- Dùng truy vấn tổng hợp nếu công thức cần nhiều dòng.

Ôn [bài học](/bai-hoc/sql-cot-sinh-tu-bieu-thuc-generated/).
