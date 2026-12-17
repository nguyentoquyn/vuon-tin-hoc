---
title: "So sánh duyệt đồ thị theo chiều rộng (BFS) và chiều sâu (DFS)"
summary: "So sánh BFS dùng hàng đợi với DFS dùng ngăn xếp trên cùng một đồ thị nhỏ."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị", "BFS", "DFS", "hàng đợi", "ngăn xếp", "danh sách kề"]
---

## Sau bài này

- Đọc được đồ thị vô hướng qua danh sách kề.
- Mô phỏng BFS bằng hàng đợi và DFS bằng ngăn xếp.
- Giải thích vì sao phải ghi nhận đỉnh đã thăm.

## Đồ thị mẫu

Danh sách kề cho biết các đỉnh nối trực tiếp với mỗi đỉnh. Ta xét các cạnh hai chiều và giữ nguyên thứ tự hàng xóm ghi dưới đây:

```python
do_thi = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"],
}
```

Vì có chu trình, thuật toán cần một tập `da_tham`; nếu không, nó có thể đi A–B–A mãi.

## BFS: thăm gần trước

BFS dùng hàng đợi FIFO. Đánh dấu đỉnh ngay khi đưa vào hàng để không xếp nó nhiều lần:

```python
from collections import deque

def bfs(do_thi, bat_dau):
    hang = deque([bat_dau])
    da_tham = {bat_dau}
    thu_tu = []
    while hang:
        hien_tai = hang.popleft()
        thu_tu.append(hien_tai)
        for ke in do_thi[hien_tai]:
            if ke not in da_tham:
                da_tham.add(ke)
                hang.append(ke)
    return thu_tu
```

Bắt đầu ở A, BFS thăm `A, B, C, D`: nó xét các đỉnh cách A một cạnh trước, rồi mới xét D. Trong đồ thị không trọng số, thứ tự này có thể dùng để tìm đường có ít cạnh nhất.

## DFS: đi sâu rồi quay lại

DFS dùng ngăn xếp LIFO. Khi cần kết quả dễ dự đoán, ta thống nhất thứ tự xét hàng xóm; đoạn mã đẩy ngược thứ tự để đỉnh đầu danh sách được lấy ra trước:

```python
def dfs(do_thi, bat_dau):
    ngan_xep = [bat_dau]
    da_tham = set()
    thu_tu = []
    while ngan_xep:
        hien_tai = ngan_xep.pop()
        if hien_tai in da_tham:
            continue
        da_tham.add(hien_tai)
        thu_tu.append(hien_tai)
        for ke in reversed(do_thi[hien_tai]):
            if ke not in da_tham:
                ngan_xep.append(ke)
    return thu_tu


assert bfs(do_thi, "A") == ["A", "B", "C", "D"]
assert dfs(do_thi, "A") == ["A", "B", "D", "C"]
```

DFS đi sâu theo một nhánh trước; thứ tự thăm có thể khác nếu đổi thứ tự hàng xóm. DFS hữu ích để kiểm tra khả năng đi tới hoặc khảo sát cấu trúc, nhưng không tự đảm bảo đường đi ngắn nhất.

## Thực hành và tự kiểm tra

Thêm cạnh A–D vào danh sách kề hai đầu rồi chạy lại. Ghi thứ tự BFS và DFS. Sau đó thử xóa tập `da_tham` và chỉ quan sát vài bước đầu để nhận ra vòng lặp.

1. BFS dùng cấu trúc nào?
2. Vì sao đánh dấu đỉnh khi xếp vào hàng đợi?
3. DFS có luôn trả về đường đi ít cạnh nhất không?

### Đáp án gợi ý

1. Hàng đợi.
2. Để tránh xếp lặp một đỉnh qua nhiều cạnh.
3. Không; DFS ưu tiên đi sâu, còn BFS mới thăm theo từng lớp khoảng cách trong đồ thị không trọng số.
