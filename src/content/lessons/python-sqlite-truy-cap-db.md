---
title: "Kết nối cơ sở dữ liệu SQLite bằng Python"
summary: "Tạo bảng và truy vấn dữ liệu SQLite từ Python bằng tham số an toàn."
grades: [10]
topic: "Python và cơ sở dữ liệu"
keywords: ["lớp 10", "Python", "SQLite", "SQL", "tham số"]
---

## Sau bài này

- Mở cơ sở dữ liệu SQLite từ Python.
- Dùng dấu giữ chỗ thay cho ghép dữ liệu vào câu lệnh SQL.
- Đọc kết quả và đóng kết nối sau khi hoàn tất.

## Python gửi câu lệnh SQL

SQLite lưu cơ sở dữ liệu trong một tệp và có thể dùng từ thư viện chuẩn `sqlite3`. Tham số tách dữ liệu khỏi câu lệnh, giúp xử lý giá trị an toàn hơn:

```python
import sqlite3

db = sqlite3.connect(":memory:")
try:
    db.execute("CREATE TABLE diem (ten TEXT, diem INTEGER)")
    db.execute("INSERT INTO diem VALUES (?, ?)", ("An", 9))
    hang = db.execute(
        "SELECT ten, diem FROM diem WHERE diem >= ?", (8,)
    ).fetchall()
    db.commit()
    assert hang == [("An", 9)]
finally:
    db.close()
```

Kết nối `:memory:` chỉ sống trong RAM của chương trình; dùng tên tệp để lưu cơ sở dữ liệu. `commit()` xác nhận thay đổi; `close()` giải phóng kết nối. Không ghép chuỗi dữ liệu người dùng vào SQL. Câu lệnh cấu trúc như tên bảng cần được kiểm soát riêng, vì placeholder dành cho giá trị chứ không phải tên cột.

## Tự luyện

Nếu người dùng nhập tên để tìm học sinh, nên đặt tên đó vào câu SQL bằng cách nào?

### Đáp án gợi ý

Dùng dấu `?` làm placeholder và truyền tên vào tuple tham số, không nối chuỗi trực tiếp.
