---
title: "Tra nhanh – CTE đệ quy"
summary: "Ghép một hàng gốc với truy vấn lặp nối các hàng con."
grades: [11]
topic: "Truy vấn phân cấp trong cơ sở dữ liệu"
keywords: ["lớp 11", "WITH RECURSIVE", "SQL"]
lesson: "sql-cte-de-quy-cay"
---

## Cấu trúc

- Anchor: chọn nút bắt đầu.
- Bước đệ quy: nối hàng con với các hàng tìm được ở lượt trước.
- `cap`: tăng 1 cho mỗi tầng.
- Dữ liệu phân cấp phải tránh chu trình hoặc có cơ chế giới hạn.
- Cú pháp chi tiết tùy hệ quản trị.

Con trực tiếp của gốc tầng 0 ở tầng 1.

Ôn [bài Duyệt quan hệ phân cấp bằng CTE đệ quy](/bai-hoc/sql-cte-de-quy-cay/).
