---
title: "Tra nhanh – Kiểm tra dữ liệu nhập trong Python"
summary: "Chuyển chuỗi sang số, bắt lỗi kiểu và kiểm tra miền giá trị trước khi xử lý."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "input", "int", "ValueError", "kiểm tra dữ liệu"]
lesson: "python-kiem-tra-du-lieu-nhap"
---

## Luồng xử lý

1. `input()` nhận dữ liệu dưới dạng `str`.
2. Dùng `try/except ValueError` quanh `int(...)` hoặc `float(...)`.
3. Kiểm tra cận và điều kiện riêng của bài toán.
4. Báo lỗi rõ ràng hoặc hỏi lại; chỉ tiếp tục với dữ liệu hợp lệ.

```python
try:
    so = int(van_ban)
except ValueError:
    so = None

if so is None:
    print("Hãy nhập số nguyên")
elif so < 0:
    print("Số phải không âm")
else:
    print("Giá trị hợp lệ:", so)
```

Đừng dùng `if not so` để phát hiện lỗi: số `0` hợp lệ nhưng là giá trị falsy. Hãy so sánh với `None`.

Ôn [bài Kiểm tra dữ liệu nhập trong Python](/bai-hoc/python-kiem-tra-du-lieu-nhap/).
