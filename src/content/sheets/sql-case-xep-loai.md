---
title: "Tra nhanh: SQL CASE"
summary: "Tạo giá trị mới theo điều kiện, còn WHERE vẫn dùng để lọc hàng."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "CASE WHEN", "điều kiện"]
lesson: "sql-case-xep-loai"
---

## Cú pháp

```sql
CASE
  WHEN dieu_kien_1 THEN gia_tri_1
  WHEN dieu_kien_2 THEN gia_tri_2
  ELSE gia_tri_khac
END
```

- Xét điều kiện theo thứ tự; dùng nhánh `WHEN` đầu tiên đúng.
- Đặt điều kiện cụ thể/cao hơn trước điều kiện rộng hơn.
- `CASE` tạo giá trị trên từng hàng.
- `WHERE` lọc hàng được giữ lại.
- `ELSE` làm rõ trường hợp còn lại.

Ôn [bài SQL CASE](/bai-hoc/sql-case-xep-loai/).
