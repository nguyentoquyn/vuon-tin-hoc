---
title: "Tra nhanh – Kết nối cơ sở dữ liệu SQLite bằng Python"
summary: "Dùng sqlite3 và placeholder để truyền dữ liệu an toàn vào truy vấn."
grades: [10]
topic: "Python và cơ sở dữ liệu"
keywords: ["lớp 10", "SQLite", "sqlite3"]
lesson: "python-sqlite-truy-cap-db"
---

## Mẫu

- Thư viện chuẩn: `sqlite3`.
- `sqlite3.connect(":memory:")` tạo DB tạm trong RAM.
- Dùng `?` và tuple dữ liệu: `execute("... WHERE ten = ?", (ten,))`.
- Đừng ghép dữ liệu người dùng thành câu SQL.
- Placeholder dành cho giá trị, không dành cho tên bảng/cột.

Ôn [bài Kết nối cơ sở dữ liệu SQLite bằng Python](/bai-hoc/python-sqlite-truy-cap-db/).
