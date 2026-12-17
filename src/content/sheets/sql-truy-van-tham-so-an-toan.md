---
title: "Tra nhanh – Truy vấn SQL bằng tham số"
summary: "Đặt placeholder cho giá trị và truyền dữ liệu riêng khỏi chuỗi câu lệnh."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "placeholder", "SQL injection", "bảo mật"]
lesson: "sql-truy-van-tham-so-an-toan"
---

## Ví dụ với SQLite

```python
conn.execute(
    "SELECT ma_tv FROM ThanhVien WHERE ma_tv = ?",
    (ma_tv,),
)
```

- Dấu `?` là placeholder cho một giá trị.
- Truyền dữ liệu trong tham số riêng, không nối chuỗi đầu vào vào SQL.
- Với một tham số Python, viết tuple `(gia_tri,)`.
- Placeholder không thay thế tên bảng/cột; tên động cần danh sách cho phép.
- Cú pháp placeholder tùy thư viện cơ sở dữ liệu.

Ôn [bài Dùng tham số để truy vấn SQL an toàn](/bai-hoc/sql-truy-van-tham-so-an-toan/).
