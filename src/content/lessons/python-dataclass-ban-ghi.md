---
title: "Dùng dataclass cho bản ghi dữ liệu Python"
summary: "Khai báo các trường dữ liệu gọn hơn khi một lớp chủ yếu lưu thông tin."
grades: [10]
topic: "Mô hình dữ liệu trong Python"
keywords: ["lớp 10", "Python", "dataclass", "lớp"]
---

## Sau bài này

- Nhận biết lớp chủ yếu dùng để lưu dữ liệu.
- Dùng `@dataclass` để tự tạo hàm khởi tạo và biểu diễn hữu ích.
- Chọn dataclass thay vì viết lặp nhiều mã khởi tạo đơn giản.

## Một lớp cho bản ghi

Lớp thông thường có thể chứa dữ liệu và hành vi. Nếu một lớp chủ yếu gom vài trường, `dataclasses` giúp khai báo ngắn gọn. Python tự tạo `__init__` và cách biểu diễn, dựa vào chú thích kiểu.

```python
from dataclasses import dataclass


@dataclass
class DiemDo:
    ten: str
    nhiet_do_c: float


do = DiemDo("Vườn trường", 28.5)
print(do)  # DiemDo(ten='Vườn trường', nhiet_do_c=28.5)
```

Dataclass không tự kiểm tra dữ liệu đầu vào theo kiểu ở thời gian chạy. Nếu cần giới hạn nhiệt độ hoặc kiểm tra tên, chương trình vẫn cần xác thực riêng. Nếu lớp có nhiều hành vi và quy tắc phức tạp, lớp thường có thể phù hợp hơn.

## Tự luyện

Tạo dataclass `Sach` gồm tên sách và số trang. Trường nào nên là `str`, trường nào nên là `int`?

### Đáp án gợi ý

`ten: str` và `so_trang: int`; sau đó tạo đối tượng như `Sach("Tin học", 120)`.
