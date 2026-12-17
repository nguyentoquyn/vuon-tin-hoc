---
title: "Segment Tree – Truy vấn trên đoạn"
summary: "Tổ chức mảng thành cây để cập nhật một điểm và gộp kết quả trên một khoảng."
grades: [11]
topic: "Cấu trúc dữ liệu cho truy vấn khoảng"
keywords: ["lớp 11", "cây đoạn", "segment tree", "truy vấn khoảng", "tổng đoạn"]
---

## Sau bài này

- Mô tả nút cây ứng với một đoạn của mảng.
- Trả lời tổng đoạn bằng cách gộp các nút con.
- Cập nhật một điểm mà không xây lại toàn bộ cây.

## Chia đoạn để gộp

Cây đoạn lưu các kết quả cho những đoạn nhỏ. Mỗi nút cha là kết quả gộp của hai con. Với phép tổng, gộp bằng phép cộng; với giá trị nhỏ nhất, có thể gộp bằng `min`.

Mã dưới đây dùng cây lặp, chỉ số ngoài bắt đầu từ 0 và khoảng truy vấn là nửa mở `[left, right)`.

```python
class SegmentTreeSum:
    def __init__(self, values):
        size = 1
        while size < len(values):
            size *= 2
        self.n = len(values)
        self.size = size
        self.tree = [0] * (2 * size)
        self.tree[size:size + len(values)] = values
        for i in range(size - 1, 0, -1):
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]

    def set_value(self, index, value):
        if not 0 <= index < self.n:
            raise IndexError("chỉ số phải thuộc mảng")
        i = self.size + index
        self.tree[i] = value
        i //= 2
        while i:
            self.tree[i] = self.tree[2 * i] + self.tree[2 * i + 1]
            i //= 2

    def range_sum(self, left, right):
        if not 0 <= left <= right <= self.n:
            raise IndexError("khoảng phải thỏa 0 <= left <= right <= n")
        total = 0
        left += self.size
        right += self.size
        while left < right:
            if left & 1:
                total += self.tree[left]
                left += 1
            if right & 1:
                right -= 1
                total += self.tree[right]
            left //= 2
            right //= 2
        return total


tree = SegmentTreeSum([2, 1, 3, 4])
assert tree.range_sum(1, 4) == 8
tree.set_value(2, 5)
assert tree.range_sum(1, 4) == 10
```

Xây cây tốn `O(n)`, cập nhật điểm và truy vấn tốn `O(log n)`, bộ nhớ `O(n)`. Mỗi nút chỉ gộp được nếu phép toán có phần tử trung hòa và kết hợp được, như tổng hoặc min.

## Tự luyện

Với `[5, 2, 6, 1]`, truy vấn `[0, 3)` rồi đổi chỉ số `1` thành `7`. Tổng đoạn `[1, 4)` sau cập nhật là bao nhiêu?

### Đáp án gợi ý

Truy vấn đầu là `5 + 2 + 6 = 13`. Sau cập nhật mảng là `[5, 7, 6, 1]`; tổng `[1, 4)` là `14`.
