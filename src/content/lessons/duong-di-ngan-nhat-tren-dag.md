---
title: "Tìm đường ngắn nhất trên đồ thị DAG"
summary: "Thư giãn cạnh theo thứ tự topo để tìm đường ngắn nhất, kể cả khi một số cạnh âm."
grades: [12]
topic: "Đồ thị và thuật toán đường đi"
keywords: ["lớp 12", "DAG", "đường đi ngắn nhất", "thứ tự topo", "cạnh âm"]
---

## Sau bài này

- Nhận ra đồ thị có hướng không chu trình (DAG).
- Tính khoảng cách ngắn nhất bằng cách xử lý đỉnh theo thứ tự topo.
- Nêu vì sao DAG có thể có cạnh âm mà không tạo chu trình âm.

## Tận dụng thứ tự phụ thuộc

Trong DAG, mọi cạnh đi từ một đỉnh sớm hơn trong thứ tự topo tới một đỉnh muộn hơn. Khi đã xử lý một đỉnh, khoảng cách ngắn nhất tới nó đã sẵn sàng để cập nhật các đỉnh kế tiếp. Vì không có chu trình, ta không cần quay lại cập nhật đỉnh cũ.

```python
from math import inf

def khoang_cach_tren_dag(do_thi, thu_tu_topo, nguon):
    khoang_cach = {u: inf for u in do_thi}
    khoang_cach[nguon] = 0

    for u in thu_tu_topo:
        if khoang_cach[u] == inf:
            continue
        for v, trong_so in do_thi[u]:
            moi = khoang_cach[u] + trong_so
            if moi < khoang_cach[v]:
                khoang_cach[v] = moi
    return khoang_cach


do_thi = {
    "S": [("A", 2), ("B", 5)],
    "A": [("B", -4), ("T", 6)],
    "B": [("T", 2)],
    "T": [],
}
thu_tu = ["S", "A", "B", "T"]
kc = khoang_cach_tren_dag(do_thi, thu_tu, "S")
assert kc == {"S": 0, "A": 2, "B": -2, "T": 0}
```

Ví dụ dùng cạnh âm `A → B`, nhưng không có chu trình. Trong DAG, xử lý các cạnh theo thứ tự topo mất `O(V + E)` sau khi đã có thứ tự đó.

## Điều kiện đầu vào

Mọi đỉnh phải có mặt trong `do_thi`; `thu_tu_topo` phải chứa mọi đỉnh theo thứ tự hợp lệ; và `nguon` phải tồn tại. Bài trước về sắp xếp topo có thể tạo thứ tự này. Nếu đồ thị có chu trình, cách xử lý một lượt không đảm bảo đáp án.

## Tự kiểm tra

1. Vì sao cạnh âm không làm thuật toán này lặp vô tận?
2. Nếu thứ tự xử lý là `[S, B, A, T]` dù có cạnh `A → B`, điều gì có thể sai?
3. Có thể thay thứ tự topo bằng sắp xếp tùy ý không?

### Đáp án gợi ý

1. DAG không có chu trình và mỗi đỉnh xử lý một lần.
2. `B` có thể xử lý trước khi nhận khoảng cách tốt hơn từ `A`.
3. Không; cần thứ tự topo để mọi tiền nhiệm được xử lý trước.
