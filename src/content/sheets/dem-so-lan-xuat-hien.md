---
title: "Tra nhanh – Đếm số lần xuất hiện"
summary: "Khởi tạo biến đếm bằng 0, duyệt từng phần tử và chỉ tăng khi điều kiện đúng."
grades: [6]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 6", "biến đếm", "duyệt dãy", "đếm phần tử"]
lesson: "dem-so-lan-xuat-hien"
---

## Mẫu thuật toán

```python
def dem_so_lan(ds, gia_tri):
    dem = 0
    for x in ds:
        if x == gia_tri:
            dem += 1
    return dem
```

- Bắt đầu `dem = 0`.
- Mỗi phần tử phù hợp làm bộ đếm tăng thêm `1`.
- Không có phần tử phù hợp hoặc dãy rỗng thì kết quả vẫn là `0`.
- Thời gian `O(n)`: duyệt dãy một lượt; không cần sắp xếp.

Ôn [bài Đếm số lần xuất hiện](/bai-hoc/dem-so-lan-xuat-hien/).
