---
title: "Floyd–Warshall tìm đường đi ngắn nhất giữa mọi cặp đỉnh"
summary: "Cập nhật dần khoảng cách tốt nhất khi cho phép thêm từng đỉnh làm điểm trung gian."
grades: [11]
topic: "Thuật toán đồ thị nâng cao"
keywords: ["lớp 11", "Floyd–Warshall", "đường đi ngắn nhất", "đồ thị"]
---

## Sau bài này

- Giải thích ý nghĩa của lượt cập nhật theo đỉnh trung gian `k`.
- Tính khoảng cách ngắn nhất giữa mọi cặp đỉnh trong đồ thị nhỏ.
- Nhận biết giới hạn `O(V³)` và trường hợp có chu trình âm.

## Cho phép thêm một điểm trung gian

Khởi tạo `d[i][j]` bằng trọng số cạnh trực tiếp, `0` nếu `i = j`, và vô cùng nếu chưa có đường. Ở lượt `k`, thử xem đi từ `i` qua `k` đến `j` có ngắn hơn đường tốt nhất đang biết không: `d[i][j] = min(d[i][j], d[i][k] + d[k][j])`.

```python
def floyd_warshall(d):
    d = [hang[:] for hang in d]
    n = len(d)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                d[i][j] = min(d[i][j], d[i][k] + d[k][j])
    return d


INF = float("inf")
ban_dau = [[0, 4, 5], [INF, 0, -2], [INF, INF, 0]]
assert floyd_warshall(ban_dau)[0][2] == 2
```

Ví dụ, đường trực tiếp `0 → 2` dài 5; đi `0 → 1 → 2` dài `4 + (-2) = 2`, nên thuật toán cập nhật thành 2. Độ phức tạp `O(V³)` và bộ nhớ `O(V²)`. Có thể có cạnh âm, nhưng không được có chu trình âm nếu cần khoảng cách hữu hạn có nghĩa.

## Tự luyện

Nếu sau khi chạy thuật toán có `d[i][i] < 0`, điều đó gợi ý điều gì?

### Đáp án gợi ý

Có chu trình âm đi từ đỉnh `i` quay lại `i`; có thể đi vòng để giảm tổng trọng số mãi, nên không tồn tại khoảng cách ngắn nhất hữu hạn theo nghĩa thông thường.
