---
title: "Tìm đường ít bước nhất trên lưới bằng BFS"
summary: "Dùng hàng đợi duyệt các ô theo khoảng cách tăng dần để tìm đường ngắn nhất khi mỗi bước có cùng chi phí."
grades: [8]
topic: "Duyệt trạng thái và tìm đường"
keywords: ["lớp 8", "BFS", "đồ thị", "lưới", "hàng đợi", "đường ngắn nhất"]
---

## Sau bài này

- Xem ô trống trên lưới như một trạng thái có thể di chuyển tới.
- Dùng hàng đợi FIFO để xét các ô theo số bước tăng dần.
- Nhận biết khi nào BFS bảo đảm tìm được đường ít bước nhất.

## Từ ô này sang ô kế tiếp

Mỗi ô trống có thể nối với các ô kề trên, dưới, trái, phải. Ta bắt đầu từ `S`, đưa nó vào hàng đợi và ghi khoảng cách 0. Mỗi lần lấy một ô ra, thêm các ô trống chưa thăm với khoảng cách tăng thêm 1. Ô đầu tiên lấy ra là `E` có khoảng cách ngắn nhất.

```python
from collections import deque

def it_buoc_ngan_nhat(luoi):
    if not luoi or not luoi[0]:
        return None
    rong = len(luoi[0])
    if any(len(hang) != rong for hang in luoi):
        raise ValueError("lưới phải là hình chữ nhật")

    bat_dau = dich = None
    for r, hang in enumerate(luoi):
        for c, o in enumerate(hang):
            if o == "S":
                bat_dau = (r, c)
            elif o == "E":
                dich = (r, c)
    if bat_dau is None or dich is None:
        raise ValueError("lưới cần có S và E")

    hang_doi = deque([(bat_dau[0], bat_dau[1], 0)])
    da_tham = {bat_dau}
    while hang_doi:
        r, c, so_buoc = hang_doi.popleft()
        if (r, c) == dich:
            return so_buoc
        for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
            nr, nc = r + dr, c + dc
            if (0 <= nr < len(luoi) and 0 <= nc < rong
                    and luoi[nr][nc] != "#" and (nr, nc) not in da_tham):
                da_tham.add((nr, nc))
                hang_doi.append((nr, nc, so_buoc + 1))
    return None


assert it_buoc_ngan_nhat(["S..", ".#.", "..E"]) == 4
assert it_buoc_ngan_nhat(["S#E"]) is None
```

Mỗi bước đi có cùng chi phí là 1. Vì hàng đợi lấy trạng thái theo thứ tự được thêm vào, BFS xét khoảng cách 0 rồi 1, 2, ... Nếu mỗi cạnh có chi phí khác nhau, cần thuật toán phù hợp như Dijkstra.

## Tự kiểm tra

1. Vì sao phải đánh dấu ô đã thăm ngay khi thêm vào hàng đợi?
2. Nếu có thể đi chéo, phần nào của thuật toán cần đổi?
3. BFS có còn bảo đảm đường ít bước nhất nếu một bước đi qua ô bùn tốn thêm 3 điểm không?

### Đáp án gợi ý

1. Để một ô không bị thêm nhiều lần và tránh duyệt lặp.
2. Thêm các hướng chéo vào danh sách bước kề.
3. Không; bước đi không còn cùng chi phí. Dijkstra phù hợp với trọng số không âm.
