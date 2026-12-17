---
title: "Tra nhanh – Thống kê nhóm bằng SQL"
summary: "Nhớ thứ tự lọc hàng, gom nhóm, lọc nhóm và sắp xếp kết quả tổng hợp."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "GROUP BY", "HAVING", "AVG", "COUNT"]
lesson: "sql-nhom-va-thong-ke"
---

## Khung truy vấn

```sql
WITH KetQua(ma_tv, lan, diem) AS (
  VALUES ('A',1,9), ('A',2,7), ('A',4,5), ('B',1,6)
)
SELECT ma_tv, AVG(diem) AS trung_binh
FROM KetQua
WHERE lan <= 3
GROUP BY ma_tv
HAVING AVG(diem) >= 8
ORDER BY trung_binh DESC, ma_tv;
```

## Ghi nhớ

- `COUNT(*)`: đếm hàng; `SUM`: tính tổng.
- `AVG`: trung bình; `MIN`/`MAX`: nhỏ nhất/lớn nhất.
- `WHERE` lọc hàng **trước** khi gom nhóm.
- `GROUP BY` tạo một nhóm cho mỗi giá trị khóa.
- `HAVING` lọc nhóm **sau** phép tổng hợp.
- `ORDER BY ... DESC` sắp giảm dần; `ASC` sắp tăng dần.

Ôn [bài Gom nhóm và thống kê dữ liệu bằng SQL](/bai-hoc/sql-nhom-va-thong-ke/).
