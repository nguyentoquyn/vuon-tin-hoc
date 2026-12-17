---
title: "Tra nhanh – SQL JOIN"
summary: "Nối bảng theo khóa và chọn INNER JOIN hoặc LEFT JOIN đúng nhu cầu."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "JOIN", "khóa ngoại", "INNER JOIN", "LEFT JOIN"]
lesson: "sql-lien-ket-bang"
---

## Mẫu truy vấn

    SELECT A.ten, B.thong_tin
    FROM A
    INNER JOIN B ON A.ma = B.ma;

- INNER JOIN: chỉ giữ cặp hàng có khóa khớp.
- LEFT JOIN: giữ tất cả hàng bên trái; thiếu hàng khớp thì cột bên phải là NULL.
- Dùng WHERE B.ma IS NULL sau LEFT JOIN để tìm hàng A chưa có liên kết.
- Luôn nêu điều kiện ON để tránh ghép mọi hàng với mọi hàng.

Ôn [bài Kết hợp bảng bằng SQL JOIN](/bai-hoc/sql-lien-ket-bang/).
