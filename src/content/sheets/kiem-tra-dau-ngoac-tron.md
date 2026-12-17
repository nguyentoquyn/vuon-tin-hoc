---
title: "Tra nhanh – Dấu ngoặc tròn cân bằng"
summary: "Dùng biến đếm; từ trái sang phải số ngoặc mở chưa ghép không được âm."
grades: [8]
topic: "Thuật toán xử lý chuỗi"
keywords: ["lớp 8", "ngoặc tròn", "chuỗi", "biến đếm"]
lesson: "kiem-tra-dau-ngoac-tron"
---

## Hai điều kiện

- Không lúc nào số ngoặc mở chưa ghép được nhỏ hơn 0.
- Kết thúc chuỗi, số ngoặc mở chưa ghép phải bằng 0.

```python
def ngoac_tron_can_bang(s):
    so_mo = 0
    for ky_tu in s:
        if ky_tu == "(":
            so_mo += 1
        elif ky_tu == ")":
            so_mo -= 1
            if so_mo < 0:
                return False
        else:
            raise ValueError("Chuỗi chỉ được có dấu ngoặc tròn")
    return so_mo == 0


assert ngoac_tron_can_bang("(()())") is True
assert not ngoac_tron_can_bang(")(")
assert not ngoac_tron_can_bang("(()")
```

Mẫu này chỉ nhận `(` và `)`. Nhiều loại ngoặc cần ngăn xếp để lưu thứ tự mở.

Ôn [bài Kiểm tra dấu ngoặc tròn](/bai-hoc/kiem-tra-dau-ngoac-tron/).
