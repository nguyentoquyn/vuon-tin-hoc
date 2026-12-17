---
title: "Tra nhanh – NULL trong SQL"
summary: "Lọc giá trị thiếu đúng cách và nhớ COUNT(cột) bỏ qua NULL."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "NULL", "IS NULL", "COUNT"]
lesson: "sql-null-va-logic-ba-gia-tri"
---

## Quy tắc

- `NULL` có nghĩa là thiếu/chưa biết; không đồng nghĩa 0 hay chuỗi rỗng.
- Dùng `IS NULL` / `IS NOT NULL`; không dùng `= NULL`.
- So sánh với NULL cho UNKNOWN; `WHERE` chỉ giữ TRUE.
- `COUNT(*)` đếm hàng; `COUNT(cột)` bỏ qua giá trị NULL ở cột đó.
- `COALESCE(cột, giá_trị_thay_thế)` có thể cung cấp giá trị hiển thị.

Ôn [bài NULL và logic ba giá trị](/bai-hoc/sql-null-va-logic-ba-gia-tri/).
