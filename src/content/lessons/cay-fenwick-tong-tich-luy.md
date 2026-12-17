---
title: "Cây Fenwick (BIT) – Tính tổng tiền tố"
summary: "Cập nhật một phần tử và trả lời tổng tiền tố trong thời gian logarit."
grades: [11]
topic: "Cấu trúc dữ liệu cho tổng đoạn"
keywords: ["lớp 11", "Fenwick", "BIT", "tổng tiền tố", "cấu trúc dữ liệu"]
---

## Sau bài này

- Dùng tổng tiền tố để trả lời tổng của một đoạn.
- Mô tả cách cây Fenwick lưu các khối lũy thừa của 2.
- Cập nhật một giá trị và truy vấn tổng trong `O(log n)`.

## Một chỉ số, nhiều khối con

Mảng cộng dồn trả lời tổng đoạn nhanh, nhưng khi một phần tử thay đổi, có thể phải tính lại nhiều tổng. Cây Fenwick (BIT) lưu các khối một phần của mảng. Với chỉ số nội bộ `i`, số `i & -i` cho biết khối đang phụ trách.

Trong lớp dưới đây, giao diện bên ngoài dùng chỉ số từ 0; bên trong cây dùng chỉ số từ 1. Hàm `prefix_sum(end)` trả tổng nửa mở `[0, end)`.

```python
class Fenwick:
    def __init__(self, n):
        self.tree = [0] * (n + 1)

    def add(self, index, delta):
        if not 0 <= index < len(self.tree) - 1:
            raise IndexError("chỉ số phải thuộc mảng")
        i = index + 1
        while i < len(self.tree):
            self.tree[i] += delta
            i += i & -i

    def prefix_sum(self, end):
        if not 0 <= end < len(self.tree):
            raise IndexError("end phải thuộc 0..n")
        total = 0
        i = end
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

    def range_sum(self, left, right):
        if not 0 <= left <= right < len(self.tree):
            raise IndexError("khoảng phải thỏa 0 <= left <= right <= n")
        return self.prefix_sum(right) - self.prefix_sum(left)


fw = Fenwick(3)
for i, value in enumerate([2, 1, 3]):
    fw.add(i, value)
assert fw.range_sum(1, 3) == 4
fw.add(1, 4)  # phần tử thứ hai tăng từ 1 lên 5
assert fw.range_sum(1, 3) == 8
```

Mỗi lần cập nhật hoặc truy vấn chỉ đi qua `O(log n)` khối; cây cần `O(n)` ô. Cách này phù hợp với tổng khi dữ liệu thay đổi từng điểm, nhưng không trực tiếp hỗ trợ mọi phép truy vấn tùy ý.

## Tự luyện

Mảng là `[4, 2, 7, 1]`. Cập nhật phần tử chỉ số `2` thêm `3`. Tổng trên `[1, 4)` là bao nhiêu?

### Đáp án gợi ý

Mảng mới là `[4, 2, 10, 1]`; tổng `2 + 10 + 1 = 13`.
