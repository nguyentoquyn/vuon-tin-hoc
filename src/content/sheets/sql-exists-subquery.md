---
title: "Tra nhanh – EXISTS trong SQL"
summary: "Lọc bản ghi ngoài dựa trên việc truy vấn con có hàng liên quan hay không."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "EXISTS", "NOT EXISTS", "truy vấn con"]
lesson: "sql-exists-subquery"
---

## Có/không có hàng liên quan

```sql
WITH ThanhVien(ma_tv) AS (VALUES ('TV01'), ('TV02')),
     DangKy(ma_tv, ma_clb) AS (VALUES ('TV01','ROBOT'), ('TV02','TIN'))
SELECT t.ma_tv FROM ThanhVien AS t
WHERE EXISTS (
  SELECT 1 FROM DangKy AS d
  WHERE d.ma_tv = t.ma_tv AND d.ma_clb = 'ROBOT'
);
```

- `EXISTS`: có ít nhất một hàng khớp.
- `NOT EXISTS`: không có hàng khớp.
- Điều kiện `d.ma_tv = t.ma_tv` liên hệ truy vấn con với hàng ngoài.
- Nhiều hàng khớp vẫn không nhân bản hàng ngoài.

Ôn [bài Kiểm tra sự tồn tại bằng SQL](/bai-hoc/sql-exists-subquery/).
