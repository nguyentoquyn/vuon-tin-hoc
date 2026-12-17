---
title: "Khai báo kiểu dữ liệu với Protocol và Generic trong Python"
summary: "Dùng Protocol và kiểu tổng quát để mô hình hóa hành vi mà không phụ thuộc lớp cụ thể."
grades: [11]
topic: "Thiết kế hợp đồng kiểu trong Python"
keywords: ["lớp 11", "Python", "Protocol", "Generic", "type hints"]
---

## Sau bài này

- Giải thích Protocol mô tả hành vi cần có thay vì lớp cha cụ thể.
- Dùng TypeVar để viết hàm giữ lại kiểu của đối tượng đầu vào.
- Nhận ra đây là hợp đồng tĩnh, không tự kiểm tra dữ liệu khi chạy.

## Kiểu theo hành vi, không theo tên lớp

Protocol mô tả những thuộc tính hoặc phương thức một đối tượng cần cung cấp. Một lớp có thể đáp ứng hợp đồng đó mà không cần kế thừa trực tiếp từ Protocol. `TypeVar` giúp hàm tổng quát trả về đúng kiểu cụ thể nhận vào:

```python
from typing import Protocol, TypeVar


class CoDiem(Protocol):
    @property
    def diem(self) -> float: ...


T = TypeVar("T", bound=CoDiem)


def tot_nhat(ds: list[T]) -> T:
    if not ds:
        raise ValueError("danh sách không được rỗng")
    return max(ds, key=lambda muc: muc.diem)
```

`HocSinh` có thuộc tính `diem` phù hợp có thể dùng với hàm dù không kế thừa `CoDiem`. Vì hàm trả về `T`, công cụ phân tích kiểu giữ được kiểu cụ thể của phần tử tốt nhất. Có thể chạy mypy hoặc pyright để kiểm tra hợp đồng; công cụ không chứng minh logic nghiệp vụ đúng và không xác thực dữ liệu lúc chạy.

## Tự luyện

Một lớp có thuộc tính `diem: float` nhưng không khai báo kế thừa `CoDiem`. Theo kiểu cấu trúc, lớp đó có thể truyền vào `tot_nhat` không?

### Đáp án gợi ý

Có, nếu lớp cung cấp đúng thuộc tính mà Protocol yêu cầu; công cụ phân tích kiểu kiểm tra hình dạng hành vi thay vì tên lớp cha.
