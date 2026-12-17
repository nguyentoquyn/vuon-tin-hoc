---
title: "Python – Số thập phân chính xác với Decimal"
summary: "Dùng chuỗi thập phân để biểu diễn giá trị tiền mà không dựa vào số thực nhị phân."
grades: [10]
topic: "Số học chính xác trong Python"
keywords: ["lớp 10", "Python", "Decimal", "số thập phân"]
---

## Sau bài này

- Giải thích số thực nhị phân có thể lưu giá trị thập phân gần đúng.
- Tạo `Decimal` từ chuỗi để tính thập phân chính xác.
- Phân biệt làm tròn hiển thị với độ chính xác của phép tính.

## Không tạo Decimal từ float

Một số thập phân như `0.1` không có biểu diễn nhị phân hữu hạn, nên `float` có thể giữ giá trị gần đúng. `Decimal` phù hợp khi cần quy tắc thập phân rõ, ví dụ tính tiền. Tạo nó từ chuỗi để giữ đúng chữ số mong muốn:

```python
from decimal import Decimal

a = Decimal("0.10")
b = Decimal("0.20")
assert a + b == Decimal("0.30")
```

Nếu tạo `Decimal(0.1)`, giá trị float gần đúng được chuyển sang và sai số đó vẫn còn. Với một số hệ thống tiền tệ đơn giản, có thể lưu số nguyên theo đơn vị nhỏ nhất (ví dụ xu) thay vì số thực. Quy tắc làm tròn phụ thuộc bài toán và cần nêu rõ.

## Tự luyện

Vì sao nên viết `Decimal("1.25")` thay vì `Decimal(1.25)`?

### Đáp án gợi ý

`1.25` trước hết được tạo thành float gần đúng; chuyển từ chuỗi giúp Decimal nhận đúng biểu diễn thập phân đã viết.
