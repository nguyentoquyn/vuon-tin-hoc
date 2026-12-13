---
title: "Luồng cực đại bằng Edmonds–Karp"
summary: "Tìm đường tăng luồng bằng BFS trong mạng dư rồi cập nhật dung lượng còn lại."
grades: [11]
topic: "Thuật toán mạng và tối ưu"
keywords: ["lớp 11", "luồng cực đại", "Edmonds–Karp", "BFS"]
---

## Sau bài này

- Phân biệt dung lượng cạnh với luồng hiện tại.
- Mô tả mạng dư và đường tăng luồng.
- Tính luồng cực đại bằng các đường BFS trên mạng nhỏ.

## Tăng luồng qua mạng dư

Mỗi cạnh có dung lượng tối đa. Mạng dư ghi lượng có thể gửi thêm; sau khi gửi luồng `x` qua cạnh `u → v`, dung lượng dư xuôi giảm `x`, còn dung lượng ngược tăng `x` để có thể điều chỉnh lựa chọn trước đó. Edmonds–Karp dùng BFS tìm đường tăng ngắn nhất theo số cạnh.

```python
from collections import deque


def luong_cuc_dai(capacity, nguon, dich):
    n = len(capacity)
    if not 0 <= nguon < n or not 0 <= dich < n or nguon == dich:
        raise ValueError("nguồn và đích phải hợp lệ, khác nhau")
    if any(len(hang) != n or any(x < 0 for x in hang) for hang in capacity):
        raise ValueError("ma trận dung lượng phải vuông và không âm")
    residual = [hang[:] for hang in capacity]
    tong = 0
    while True:
        cha = [-1] * n
        cha[nguon] = nguon
        queue = deque([nguon])
        while queue and cha[dich] == -1:
            u = queue.popleft()
            for v, con_lai in enumerate(residual[u]):
                if con_lai > 0 and cha[v] == -1:
                    cha[v] = u
                    queue.append(v)
        if cha[dich] == -1:
            return tong
        tang = float("inf")
        v = dich
        while v != nguon:
            u = cha[v]
            tang = min(tang, residual[u][v])
            v = u
        v = dich
        while v != nguon:
            u = cha[v]
            residual[u][v] -= tang
            residual[v][u] += tang
            v = u
        tong += tang


c = [[0, 3, 2, 0], [0, 0, 1, 2], [0, 0, 0, 3], [0, 0, 0, 0]]
assert luong_cuc_dai(c, 0, 3) == 5
```

Trong ví dụ, tổng luồng từ 0 tới 3 là 5. Thuật toán kết thúc khi BFS không còn đường từ nguồn tới đích. Mã kiểm tra nguồn/đích khác nhau và ma trận vuông, dung lượng không âm. Edmonds–Karp có tối đa `O(VE)` lần tăng luồng; BFS quét ma trận mất `O(V²)`, nên cài đặt minh họa có cận `O(V³E)` và dùng `O(V²)` bộ nhớ. Cài đặt danh sách kề có thể giảm chi phí mỗi lượt BFS xuống `O(E)`.

## Tự luyện

Nếu một đường tăng có cạnh dư lần lượt 4, 2 và 7, tối đa thêm bao nhiêu đơn vị luồng trên đường đó?

### Đáp án gợi ý

Thêm được 2 đơn vị, là dung lượng nhỏ nhất trên đường (nút thắt cổ chai).
