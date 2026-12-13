---
title: "Tìm đường đi Euler qua mỗi cạnh một lần"
summary: "Phân biệt đường đi Euler với đường đi ngắn nhất và dùng ngăn xếp để tìm một lộ trình."
grades: [12]
topic: "Đồ thị và thuật toán đường đi"
keywords: ["lớp 12", "đường đi Euler", "chu trình Euler", "bậc đỉnh", "đồ thị"]
---

## Sau bài này

- Phân biệt đường đi qua mọi cạnh với đường đi qua mọi đỉnh.
- Dùng bậc đỉnh để nhận biết khi nào đồ thị vô hướng có đường đi Euler.
- Mô tả cách dựng lộ trình bằng ngăn xếp và mã cạnh.

## Mỗi cạnh đúng một lần

Một **đường đi Euler** đi qua mỗi cạnh đúng một lần; một **chu trình Euler** còn quay về đỉnh bắt đầu. Điều kiện này nói về cạnh, khác với bài đường đi ngắn nhất vốn tối thiểu hóa tổng trọng số.

Trong đồ thị vô hướng liên thông (bỏ qua đỉnh cô lập):

- Nếu mọi đỉnh có bậc chẵn, có chu trình Euler.
- Nếu đúng hai đỉnh có bậc lẻ, có đường đi Euler bắt đầu ở một đỉnh lẻ và kết thúc ở đỉnh kia.
- Nếu số đỉnh bậc lẻ khác 0 hoặc 2, không có đường đi Euler.

Thuật toán Hierholzer dùng ngăn xếp. Mỗi cạnh cần một mã riêng để hai cạnh song song vẫn được xem là hai cạnh khác nhau. Khi ở một đỉnh còn cạnh chưa dùng, đi theo cạnh đó; nếu hết cạnh chưa dùng, lấy đỉnh khỏi ngăn xếp và thêm vào lộ trình ngược.

```python
def duong_euler_vo_huong(so_dinh, canh):
    ke = [[] for _ in range(so_dinh)]
    bac = [0] * so_dinh
    for ma, (u, v) in enumerate(canh):
        ke[u].append((v, ma))
        ke[v].append((u, ma))
        bac[u] += 1
        bac[v] += 1

    dinh_le = [u for u in range(so_dinh) if bac[u] % 2 == 1]
    if len(dinh_le) not in (0, 2):
        return None
    co_canh = [u for u in range(so_dinh) if bac[u] > 0]
    if not co_canh:
        return []

    bat_dau = dinh_le[0] if dinh_le else co_canh[0]
    da_dung = set()
    ngan_xep = [bat_dau]
    lo_trinh = []
    while ngan_xep:
        u = ngan_xep[-1]
        while ke[u] and ke[u][-1][1] in da_dung:
            ke[u].pop()
        if not ke[u]:
            lo_trinh.append(ngan_xep.pop())
        else:
            v, ma = ke[u].pop()
            da_dung.add(ma)
            ngan_xep.append(v)

    if len(da_dung) != len(canh):
        return None  # Cạnh nằm ở phần không liên thông
    return lo_trinh[::-1]


canh = [(0, 1), (1, 2), (2, 0), (0, 3)]
lo_trinh = duong_euler_vo_huong(4, canh)
assert lo_trinh is not None and len(lo_trinh) == len(canh) + 1
```

Kiểm tra số cạnh đã dùng giúp phát hiện phần đồ thị có cạnh nhưng không liên thông với điểm bắt đầu. Mỗi cạnh được xử lý một số lần hằng định, nên thời gian là `O(V + E)`.

## Tự kiểm tra

1. Đồ thị có bậc các đỉnh `[2, 2, 2]` có thể có chu trình Euler không?
2. Nếu có bốn đỉnh bậc lẻ, có đường đi Euler không?
3. Vì sao mỗi cạnh cần mã riêng?

### Đáp án gợi ý

1. Có thể, nếu phần có cạnh liên thông.
2. Không.
3. Để phân biệt hai cạnh song song giữa cùng một cặp đỉnh.
