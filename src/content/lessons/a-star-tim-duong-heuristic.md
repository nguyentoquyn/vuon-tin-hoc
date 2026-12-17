---
title: "A* – Tìm đường với hàm ước lượng heuristic"
summary: "Kết hợp quãng đường đã đi với ước lượng còn lại để ưu tiên hướng hứa hẹn."
grades: [11]
topic: "Thuật toán tìm đường nâng cao"
keywords: ["lớp 11", "A*", "đồ thị", "heuristic", "tìm đường"]
---

## Sau bài này

- Phân biệt chi phí đã đi `g` với ước lượng còn lại `h`.
- Mô tả vì sao A* ưu tiên nút có `f = g + h` nhỏ.
- Nêu điều kiện để ước lượng không làm mất đường tối ưu.

## Ước lượng để chọn hướng

Dijkstra ưu tiên đường có chi phí đã đi nhỏ nhất. A* cộng thêm `h(u)`, ước lượng chi phí từ đỉnh `u` tới đích. Với trọng số không âm, phiên bản dưới đây tìm được đường tối ưu nếu `h(dich) = 0` và `h(u)` không vượt quá chi phí thật còn lại từ mỗi đỉnh `u`. Khi tìm thấy đường rẻ hơn tới một đỉnh, ta đưa đỉnh đó trở lại hàng đợi. Trên lưới đi bốn hướng với mỗi bước tốn 1, khoảng cách Manhattan là một ước lượng phù hợp.

```python
from heapq import heappop, heappush


def a_star(ke, bat_dau, dich, h):
    tot_nhat = {bat_dau: 0}
    cha = {bat_dau: None}
    hang_doi = [(h(bat_dau), 0, bat_dau)]
    while hang_doi:
        _, g, u = heappop(hang_doi)
        if g != tot_nhat[u]:
            continue
        if u == dich:
            duong = []
            while u is not None:
                duong.append(u)
                u = cha[u]
            return g, list(reversed(duong))
        for v, chi_phi in ke[u]:
            moi = g + chi_phi
            if moi < tot_nhat.get(v, float("inf")):
                tot_nhat[v] = moi
                cha[v] = u
                heappush(hang_doi, (moi + h(v), moi, v))
    return None


ke = {"S": [("A", 1), ("B", 4)], "A": [("B", 1), ("G", 6)],
      "B": [("G", 3)], "G": []}
uoc_luong = {"S": 4, "A": 3, "B": 2, "G": 0}
assert a_star(ke, "S", "G", lambda v: uoc_luong[v]) == (5, ["S", "A", "B", "G"])
```

Trong ví dụ, đường tối ưu dài 5. Nếu `h` lớn hơn chi phí còn lại thật, thuật toán có thể bỏ lỡ đường tối ưu. Mã giả định trọng số không âm và heuristic phù hợp; với heuristic nhất quán, phiên bản này giữ được tính chất chuẩn. Bộ nhớ có thể lớn vì cần lưu các nút đã mở.

## Tự luyện

Nếu từ một nút tới đích còn ít nhất 6 bước, liệu `h = 4` có thể là một heuristic không vượt quá chi phí thật không?

### Đáp án gợi ý

Có. `4` không lớn hơn chi phí thật ít nhất 6, dù ước lượng này có thể kém sát.
