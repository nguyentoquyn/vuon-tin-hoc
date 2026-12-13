---
title: "Tra nhanh: Thống kê nhóm bằng SQL"
summary: "Nhớ thứ tự lọc hàng, gom nhóm, lọc nhóm và sắp xếp kết quả tổng hợp."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "GROUP BY", "HAVING", "AVG", "COUNT"]
lesson: "sql-nhom-va-thong-ke"
---

## Khung truy vấn

```sql
SELECT cot_nhom, AVG(gia_tri) AS trung_binh
FROM Bang
WHERE dieu_kien_tren_hang
GROUP BY cot_nhom
HAVING AVG(gia_tri) >= nguong
ORDER BY trung_binh DESC;
```

## Ghi nhớ

- `COUNT(*)`: đếm hàng; `SUM`: tính tổng.
- `AVG`: trung bình; `MIN`/`MAX`: nhỏ nhất/lớn nhất.
- `WHERE` lọc hàng **trước** khi gom nhóm.
- `GROUP BY` tạo một nhóm cho mỗi giá trị khóa.
- `HAVING` lọc nhóm **sau** phép tổng hợp.
- `ORDER BY ... DESC` sắp giảm dần; `ASC` sắp tăng dần.

Ôn [bài Gom nhóm và thống kê dữ liệu bằng SQL](/bai-hoc/sql-nhom-va-thong-ke/).
