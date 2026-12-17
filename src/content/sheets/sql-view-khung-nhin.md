---
title: "Tra nhanh – Tạo và sử dụng bảng ảo (VIEW) trong SQL"
summary: "Đặt tên cho một truy vấn SELECT để dùng lại như một bảng ảo."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "VIEW", "khung nhìn"]
lesson: "sql-view-khung-nhin"
---

## Cú pháp cơ bản

```sql
CREATE TABLE DangKy(ma_tv TEXT, ma_clb TEXT);
INSERT INTO DangKy VALUES ('TV01','TIN'), ('TV02','ROBOT');
CREATE VIEW NhomTin AS
SELECT ma_tv FROM DangKy WHERE ma_clb = 'TIN';

SELECT * FROM NhomTin;
```

- View thông thường lưu định nghĩa truy vấn; kết quả được lấy từ bảng gốc.
- Dùng để đặt tên và tái sử dụng truy vấn.
- Có thể chỉ đưa ra các cột cần thiết.
- Quyền, cập nhật qua view và cú pháp phụ thuộc hệ quản trị.
- Materialized view là loại riêng có lưu kết quả.

Ôn [bài SQL VIEW](/bai-hoc/sql-view-khung-nhin/).
