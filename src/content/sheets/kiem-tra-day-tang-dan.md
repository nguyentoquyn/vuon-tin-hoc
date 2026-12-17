---
title: "Tra nhanh – Kiểm tra dãy không giảm"
summary: "So sánh từng cặp hàng xóm; trả False ngay khi gặp cặp sai thứ tự."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "dãy tăng", "điều kiện", "sắp xếp"]
lesson: "kiem-tra-day-tang-dan"
---

## Mẫu kiểm tra

```python
def khong_giam(ds):
    for i in range(len(ds) - 1):
        if ds[i] > ds[i + 1]:
            return False
    return True


assert khong_giam([2, 2, 5, 9]) is True
assert not khong_giam([2, 1])
assert khong_giam([])
```

- Không giảm cho phép hai phần tử kề nhau bằng nhau.
- Tăng nghiêm ngặt phải dùng điều kiện `ds[i] >= ds[i + 1]` để phát hiện sai.
- Dãy rỗng và dãy một phần tử không có cặp sai thứ tự.
- Thời gian `O(n)`, bộ nhớ phụ `O(1)`.
- Tìm kiếm nhị phân cần đầu vào đã có thứ tự.

Ôn [bài Kiểm tra dãy tăng dần](/bai-hoc/kiem-tra-day-tang-dan/).
