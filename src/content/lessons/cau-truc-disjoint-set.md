---
title: "Cấu trúc DSU – Gộp nhóm và kiểm tra liên thông"
summary: "Dùng Union–Find để kiểm tra hai phần tử có cùng nhóm và hợp nhất các nhóm."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc dữ liệu"
keywords: ["lớp 12", "DSU", "Union-Find", "hợp nhóm", "đồ thị"]
---

## Sau bài này

- Mô tả hai thao tác `find` và `union`.
- Dùng gốc đại diện để so sánh hai nhóm.
- Giải thích nén đường đi và hợp nhất theo kích thước.

## Mỗi nhóm có một đại diện

Disjoint Set Union lưu các nhóm rời nhau. Mỗi nhóm có một phần tử làm **gốc đại diện**. `find(x)` tìm gốc của nhóm chứa `x`; `union(a, b)` hợp nhất hai nhóm nếu chúng khác nhau.

Khởi đầu mỗi đỉnh là nhóm riêng. Sau `union(0, 1)` và `union(1, 2)`, các đỉnh 0, 1 và 2 thuộc cùng nhóm. Gọi `find(0)` và `find(2)` sẽ cho cùng một gốc, dù số gốc cụ thể phụ thuộc thứ tự hợp nhất.

```python
class DisjointSet:
    def __init__(self, n):
        self.cha = list(range(n))
        self.kich_thuoc = [1] * n

    def find(self, x):
        if self.cha[x] != x:
            self.cha[x] = self.find(self.cha[x])
        return self.cha[x]

    def union(self, a, b):
        goc_a, goc_b = self.find(a), self.find(b)
        if goc_a == goc_b:
            return False
        if self.kich_thuoc[goc_a] < self.kich_thuoc[goc_b]:
            goc_a, goc_b = goc_b, goc_a
        self.cha[goc_b] = goc_a
        self.kich_thuoc[goc_a] += self.kich_thuoc[goc_b]
        return True


ds = DisjointSet(4)
assert ds.union(0, 1)
assert ds.union(1, 2)
assert ds.find(0) == ds.find(2)
assert not ds.union(0, 2)
```

**Nén đường đi** rút ngắn đường từ phần tử tới gốc khi tìm. **Hợp nhất theo kích thước** gắn cây nhỏ vào cây lớn để cây không quá cao. Kết hợp hai cách, mỗi thao tác có thời gian trung bình gần như hằng số trong thực tế.

## Dùng trong bài toán nào?

DSU hữu ích khi lần lượt thêm các kết nối và cần hỏi hai đỉnh đã nối với nhau chưa. Kruskal dùng nó để tránh thêm cạnh tạo chu trình. DSU cơ bản chỉ hợp nhất nhóm; nó không trực tiếp tách một nhóm thành các nhóm nhỏ.

## Tự kiểm tra

1. `find(x)` trả về thông tin gì?
2. `union(a, b)` trả về sai khi nào trong ví dụ?
3. DSU cơ bản có thao tác tách nhóm không?

### Đáp án gợi ý

1. Gốc đại diện của nhóm chứa `x`.
2. Khi `a` và `b` đã cùng nhóm.
3. Không; cấu trúc cơ bản chỉ hỗ trợ tìm và hợp nhất.
