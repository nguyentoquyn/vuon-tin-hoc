---
title: "Python – Sinh tổ hợp bằng itertools"
summary: "Tạo các cách chọn hoặc ghép dữ liệu mà không tự viết nhiều vòng lặp lồng nhau."
grades: [10]
topic: "Lặp và tổ hợp dữ liệu Python"
keywords: ["lớp 10", "Python", "itertools", "tổ hợp"]
---

## Sau bài này

- Phân biệt tổ hợp (không xét thứ tự) với tích Descartes.
- Dùng `itertools.combinations` và `product`.
- Ước lượng số kết quả để tránh tạo lượng dữ liệu quá lớn.

## Sinh các lựa chọn

`combinations(items, r)` tạo các nhóm `r` phần tử không lặp và không phân biệt thứ tự. `product(a, b)` ghép từng phần tử của dãy thứ nhất với từng phần tử dãy thứ hai.

```python
from itertools import combinations, product

mon = ["Toán", "Tin", "Sinh", "Văn"]
cap_mon = list(combinations(mon, 2))
assert len(cap_mon) == 6

mau = ["đen", "trắng"]
co = ["S", "M", "L"]
lua_chon = list(product(mau, co))
assert len(lua_chon) == 6
```

Có `C(4, 2) = 6` cặp môn; với 2 màu và 3 cỡ có `2 × 3 = 6` lựa chọn. Một số hàm `itertools` trả iterator, có thể duyệt từng kết quả thay vì đổi toàn bộ sang `list` để tiết kiệm bộ nhớ.

## Tự luyện

Có 5 bạn và cần chọn nhóm 2 bạn. Có bao nhiêu nhóm khác nhau?

### Đáp án gợi ý

`C(5, 2) = 5 × 4 / 2 = 10` nhóm.
