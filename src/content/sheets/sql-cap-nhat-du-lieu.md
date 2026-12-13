---
title: "Tra nhanh: Thêm, sửa, xóa SQL"
summary: "Giới hạn bản ghi bị tác động và xem trước điều kiện trước khi thay đổi dữ liệu."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "INSERT", "UPDATE", "DELETE", "WHERE"]
lesson: "sql-them-sua-xoa"
---

## Mẫu lệnh

```sql
INSERT INTO ThanhVien (ma_tv, lop) VALUES ('TV07', '11A');
UPDATE ThanhVien SET lop = '11B' WHERE ma_tv = 'TV07';
DELETE FROM DangKy WHERE ma_tv = 'TV07' AND ma_clb = 'ROBOT';
```

- Dùng `WHERE` để chỉ đúng hàng cần đổi hoặc xóa.
- Trước `UPDATE`/`DELETE`, chạy `SELECT` với cùng điều kiện để xem hàng khớp.
- Kiểm tra số hàng bị ảnh hưởng.
- Tập trên dữ liệu giả hoặc bản sao.

Ôn [bài Thêm, sửa và xóa SQL](/bai-hoc/sql-them-sua-xoa/).
