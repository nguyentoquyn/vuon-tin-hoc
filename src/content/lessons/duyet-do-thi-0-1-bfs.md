---
title: "BFS 0–1 – Tìm đường đi ngắn nhất với trọng số 0 hoặc 1"
summary: "Dùng deque để xử lý cạnh miễn phí và cạnh tốn một đơn vị trong thời gian tuyến tính."
grades: [11]
topic: "Thuật toán đường đi ngắn trên đồ thị"
keywords: ["lớp 11", "0-1 BFS", "deque", "đồ thị"]
---

## Sau bài này

- Nêu điều kiện trọng số cạnh chỉ là 0 hoặc 1.
- Dùng deque để ưu tiên cạnh trọng số 0.
- Phân biệt 0-1 BFS với BFS không trọng số và Dijkstra tổng quát.

## Hai mức chi phí, hai đầu hàng đợi

BFS thông thường phù hợp khi mọi cạnh có cùng chi phí. Nếu mỗi cạnh chỉ có trọng số 0 hoặc 1, ta có thể dùng deque: cạnh 0 được đưa lên đầu, cạnh 1 đưa xuống cuối. Nhờ vậy các đỉnh có chi phí nhỏ được xử lý trước.

```python
from collections import deque


def duong_di_01(ke, bat_dau):
    vo_cung = float("inf")
    khoang_cach = {bat_dau: 0}
    hang = deque([(0, bat_dau)])
    while hang:
        chi_phi_u, u = hang.popleft()
        if chi_phi_u != khoang_cach[u]:
            continue  # bỏ mục cũ sau khi khoảng cách đã được cải thiện
        for v, trong_so in ke[u]:
            if trong_so not in (0, 1):
                raise ValueError("trọng số chỉ được là 0 hoặc 1")
            moi = chi_phi_u + trong_so
            if moi < khoang_cach.get(v, vo_cung):
                khoang_cach[v] = moi
                muc_moi = (moi, v)
                (hang.appendleft if trong_so == 0 else hang.append)(muc_moi)
    return khoang_cach
```

Mỗi lần tìm được đường tốt hơn, cập nhật khoảng cách và xếp lại đỉnh. Với đồ thị trọng số 0/1, thuật toán có thể chạy `O(V + E)`. Nếu cạnh có trọng số bất kỳ không âm, dùng Dijkstra; trọng số âm cần phương pháp khác.

## Tự luyện

Một cạnh có trọng số 0 được phát hiện. Đưa đỉnh kế tiếp vào đầu hay cuối deque?

### Đáp án gợi ý

Đầu deque để xử lý trước, vì cạnh đó không làm tăng tổng chi phí.
