---
title: "Python – Tự tạo context manager với contextlib"
summary: "Đóng gói thao tác chuẩn bị và dọn dẹp thành một khối with có thể tái sử dụng."
grades: [10]
topic: "Context manager trong Python"
keywords: ["lớp 10", "Python", "with", "contextlib", "dọn dẹp"]
---

## Sau bài này

- Mô tả phần chuẩn bị, phần thân và phần dọn dẹp của context manager.
- Tạo context manager hàm bằng `@contextmanager`.
- Dùng `try/finally` để dọn dẹp khi phần thân kết thúc hoặc phát sinh lỗi.

## Đóng gói một khối thao tác

Context manager định nghĩa việc chuẩn bị khi vào khối `with` và dọn dẹp khi rời khối. Bài đọc/ghi tệp đã dùng `with` cho tệp; ở đây ta tự tạo một manager để đo thời gian một đoạn công việc. `@contextmanager` biến một hàm generator thành manager: lệnh trước `yield` chạy khi vào, `finally` chạy khi thoát.

```python
from contextlib import contextmanager
from time import perf_counter


@contextmanager
def do_thoi_gian(ten):
    bat_dau = perf_counter()
    try:
        yield
    finally:
        print(f"{ten}: {perf_counter() - bat_dau:.3f} giây")


with do_thoi_gian("tinh tong"):
    tong = sum(range(1_000_000))
```

Khối `finally` chạy cả khi phần thân kết thúc bình thường lẫn khi có lỗi. Vì không bắt và nuốt ngoại lệ, lỗi vẫn được truyền tiếp sau khi dọn dẹp. Manager này chỉ minh họa cấu trúc; đo hiệu năng nghiêm túc cần nhiều lần chạy và công cụ phù hợp.

## Ví dụ

Nếu lệnh trong khối `with do_thoi_gian(...)` phát sinh lỗi, phần `finally` vẫn in thời gian rồi ngoại lệ tiếp tục được báo.

## Thực hành: theo dõi bước vào và bước ra

Trong manager dùng `@contextmanager`, lệnh nào được chạy khi vào khối và phần nào chạy khi thoát?

### Đáp án gợi ý

Các lệnh trước `yield` chạy khi vào. Các lệnh trong `finally` chạy khi thoát, kể cả sau lỗi.
