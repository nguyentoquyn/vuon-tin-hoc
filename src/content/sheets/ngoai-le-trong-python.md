---
title: "Tra nhanh – Ngoại lệ Python"
summary: "Đặt thao tác có thể lỗi trong try và bắt chính xác ngoại lệ dự kiến."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "Python", "try except", "ValueError", "ngoại lệ"]
lesson: "ngoai-le-trong-python"
---

## Mẫu an toàn

~~~python
try:
    gia_tri = int(text)
except ValueError:
    thong_bao = "Hãy nhập số nguyên"
else:
    thong_bao = f"Đã nhận {gia_tri}"
~~~

- Chỉ đặt thao tác có thể phát sinh lỗi trong try.
- Bắt đúng loại lỗi như ValueError.
- Kiểm tra miền giá trị sau khi chuyển kiểu.
- Tránh except trống vì có thể che lỗi lập trình.

Ôn [bài Bắt và xử lý ngoại lệ](/bai-hoc/ngoai-le-trong-python/).
