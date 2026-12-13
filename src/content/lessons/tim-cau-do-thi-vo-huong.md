---
title: "Tìm cạnh cầu trong đồ thị vô hướng"
summary: "Dùng thời điểm thăm và giá trị low để nhận ra cạnh mà khi bỏ đi sẽ tách đồ thị."
grades: [11]
topic: "Thuật toán đồ thị nâng cao"
keywords: ["lớp 11", "cạnh cầu", "DFS", "đồ thị"]
---

## Sau bài này

- Nêu được cạnh cầu là gì.
- Hiểu `low[v]` cho biết nhánh DFS từ `v` có thể quay về thời điểm thăm nào sớm nhất.
- Áp dụng điều kiện `low[v] > tin[u]` cho cạnh cây DFS `(u, v)`.

## Khi một cạnh giữ hai vùng nối với nhau

Trong đồ thị vô hướng liên thông, một cạnh là **cầu** nếu bỏ nó làm số thành phần liên thông tăng. Khi DFS từ `u` đi xuống con `v`, nếu nhánh `v` không thể quay ngược về `u` hoặc tổ tiên của `u`, cạnh `(u, v)` là cầu. Với đồ thị đơn, điều kiện là `low[v] > tin[u]`.

```python
def tim_cau(so_dinh, canh):
    ke = [[] for _ in range(so_dinh)]
    for u, v in canh:
        ke[u].append(v)
        ke[v].append(u)
    tin = [-1] * so_dinh
    low = [0] * so_dinh
    cau = []
    thoi_gian = 0

    def dfs(u, cha):
        nonlocal thoi_gian
        tin[u] = low[u] = thoi_gian
        thoi_gian += 1
        for v in ke[u]:
            if v == cha:
                continue
            if tin[v] != -1:
                low[u] = min(low[u], tin[v])
            else:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > tin[u]:
                    cau.append((u, v))

    for u in range(so_dinh):
        if tin[u] == -1:
            dfs(u, -1)
    return cau


assert set(map(frozenset, tim_cau(3, [(0, 1), (1, 2)]))) == {
    frozenset((0, 1)), frozenset((1, 2))
}
```

Mã giả định đồ thị **đơn**, không có cạnh song song; nếu có cạnh song song, cần nhận diện cạnh bằng ID thay vì bỏ mọi cạnh về cha. DFS đệ quy có thể chạm giới hạn đệ quy trên đồ thị rất dài; cài đặt thực tế có thể dùng DFS lặp. Mỗi đỉnh/cạnh được xét số lần hằng số: `O(V + E)`.

## Tự luyện

Đồ thị là tam giác `0–1`, `1–2`, `2–0`. Cạnh nào là cầu?

### Đáp án gợi ý

Không có cạnh cầu. Bỏ một cạnh bất kỳ vẫn còn đường đi vòng qua hai cạnh kia.
