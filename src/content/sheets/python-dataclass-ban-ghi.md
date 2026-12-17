---
title: "Tra nhanh – Dùng dataclass cho bản ghi dữ liệu Python"
summary: "Dùng dataclass khi cần một lớp gọn để lưu các trường dữ liệu."
grades: [10]
topic: "Mô hình dữ liệu trong Python"
keywords: ["lớp 10", "dataclass", "Python"]
lesson: "python-dataclass-ban-ghi"
---

## Mẫu

```python
from dataclasses import dataclass

@dataclass
class Sach:
    ten: str
    so_trang: int
```

- Python tự tạo hàm khởi tạo và biểu diễn cơ bản.
- Type hint không tự xác thực dữ liệu khi chạy.
- Quy tắc dữ liệu vẫn cần kiểm tra riêng.

Ôn [bài Dùng dataclass cho bản ghi dữ liệu Python](/bai-hoc/python-dataclass-ban-ghi/).
