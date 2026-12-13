---
title: "Tra nhanh: SQL VIEW"
summary: "Đặt tên cho một truy vấn SELECT để dùng lại như một bảng ảo."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "VIEW", "khung nhìn"]
lesson: "sql-view-khung-nhin"
---

## Cú pháp cơ bản

```sql
CREATE VIEW TenKhungNhin AS
SELECT cot_can_xem
FROM BangDuLieu
WHERE dieu_kien;

SELECT * FROM TenKhungNhin;
```

- View thông thường lưu định nghĩa truy vấn; kết quả được lấy từ bảng gốc.
- Dùng để đặt tên và tái sử dụng truy vấn.
- Có thể chỉ đưa ra các cột cần thiết.
- Quyền, cập nhật qua view và cú pháp phụ thuộc hệ quản trị.
- Materialized view là loại riêng có lưu kết quả.

Ôn [bài SQL VIEW](/bai-hoc/sql-view-khung-nhin/).
