---
title: "Tra nhanh – Thêm, sửa, xóa SQL"
summary: "Giới hạn bản ghi bị tác động và xem trước điều kiện trước khi thay đổi dữ liệu."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "INSERT", "UPDATE", "DELETE", "WHERE"]
lesson: "sql-them-sua-xoa"
---

## Mẫu lệnh

```sql
CREATE TABLE ThanhVien(ma_tv TEXT PRIMARY KEY, lop TEXT);
INSERT INTO ThanhVien VALUES ('TV07', '11A'), ('TV08', '11B');
UPDATE ThanhVien SET lop = '11B' WHERE ma_tv = 'TV07';
SELECT * FROM ThanhVien;
DELETE FROM ThanhVien WHERE ma_tv = 'TV07';
SELECT * FROM ThanhVien;
```

- Dùng `WHERE` để chỉ đúng hàng cần đổi hoặc xóa.
- Trước `UPDATE`/`DELETE`, chạy `SELECT` với cùng điều kiện để xem hàng khớp.
- Kiểm tra số hàng bị ảnh hưởng.
- Tập trên dữ liệu giả hoặc bản sao.

Ôn [bài Thêm, sửa và xóa SQL](/bai-hoc/sql-them-sua-xoa/).
