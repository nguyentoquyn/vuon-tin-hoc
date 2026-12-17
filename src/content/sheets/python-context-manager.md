---
title: "Tra nhanh – Python – Tự tạo context manager với contextlib"
summary: "Dùng `@contextmanager`, yield một lần và đặt việc dọn dẹp trong finally."
grades: [10]
topic: "Context manager trong Python"
keywords: ["lớp 10", "Python", "contextlib", "with"]
lesson: "python-context-manager"
---

```python
from contextlib import contextmanager


@contextmanager
def manager():
    # chuẩn bị
    try:
        yield
    finally:
        # dọn dẹp
        pass
```

- Code trước `yield`: khi vào khối.
- Code trong `finally`: khi rời khối, kể cả sau lỗi.
- Không bắt và nuốt ngoại lệ nếu không chủ ý xử lý.
- `with manager():` chạy phần thân giữa bước chuẩn bị và dọn dẹp.

Ôn [bài Tự tạo context manager với contextlib](/bai-hoc/python-context-manager/).
