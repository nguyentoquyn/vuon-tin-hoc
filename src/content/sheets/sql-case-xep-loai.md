---
title: "Tra nhanh – SQL CASE"
summary: "Tạo giá trị mới theo điều kiện, còn WHERE vẫn dùng để lọc hàng."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "CASE WHEN", "điều kiện"]
lesson: "sql-case-xep-loai"
---

## Cú pháp

```sql
WITH KetQua(diem) AS (VALUES (8), (6), (5))
SELECT diem, CASE
  WHEN diem >= 8 THEN 'Tốt'
  WHEN diem >= 6 THEN 'Đạt'
  ELSE 'Cần ôn thêm'
END AS nhan FROM KetQua;
```

- Xét điều kiện theo thứ tự; dùng nhánh `WHEN` đầu tiên đúng.
- Đặt điều kiện cụ thể/cao hơn trước điều kiện rộng hơn.
- `CASE` tạo giá trị trên từng hàng.
- `WHERE` lọc hàng được giữ lại.
- `ELSE` làm rõ trường hợp còn lại.

Ôn [bài SQL CASE](/bai-hoc/sql-case-xep-loai/).
