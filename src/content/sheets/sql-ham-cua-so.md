---
title: "Tra nhanh – Hàm cửa sổ SQL"
summary: "Dùng OVER để phân tích trong nhóm mà vẫn giữ các dòng chi tiết."
grades: [12]
topic: "Truy vấn phân tích dữ liệu SQL"
keywords: ["lớp 12", "SQL", "OVER", "PARTITION BY", "RANK"]
lesson: "sql-ham-cua-so"
---

## Khung truy vấn

```sql
WITH KetQua(ma, lop, diem) AS (
  VALUES (1,'12A',8), (2,'12A',8), (3,'12B',9)
)
SELECT ma, lop, diem,
       ROW_NUMBER() OVER (
         PARTITION BY lop ORDER BY diem DESC, ma
       ) AS stt,
       RANK() OVER (PARTITION BY lop ORDER BY diem DESC) AS hang
FROM KetQua ORDER BY lop, stt;
```

- `OVER`: xác định cửa sổ dòng được dùng.
- `PARTITION BY`: chia nhóm, không gộp dòng.
- `ORDER BY`: thứ tự trong từng cửa sổ.
- `ROW_NUMBER`: số thứ tự riêng; `RANK`/`DENSE_RANK`: cho đồng hạng.
- Dùng `GROUP BY` khi muốn một dòng tổng hợp cho mỗi nhóm.

Ôn [bài Phân tích từng dòng bằng hàm cửa sổ SQL](/bai-hoc/sql-ham-cua-so/).
