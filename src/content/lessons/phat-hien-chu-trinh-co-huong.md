---
title: "Phát hiện chu trình trong đồ thị có hướng bằng DFS"
summary: "Dùng ba trạng thái đỉnh để nhận biết cạnh quay về đường đệ quy hiện tại."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "DFS", "chu trình có hướng", "đồ thị", "màu trạng thái"]
---

## Sau bài này

- Phân biệt đỉnh chưa thăm, đang duyệt và đã hoàn tất.
- Nhận ra cạnh quay về đỉnh đang nằm trên ngăn xếp DFS.
- Dùng DFS để kiểm tra chu trình trong đồ thị có hướng.

## Ba trạng thái

- `0`: chưa bắt đầu thăm đỉnh.
- `1`: đỉnh đang nằm trên đường DFS hiện tại.
- `2`: đã thăm xong đỉnh và các nhánh đi ra từ nó.

Khi DFS gặp cạnh tới đỉnh trạng thái `1`, ta đã quay về một đỉnh trên đường hiện tại nên tìm thấy chu trình. Cạnh tới đỉnh trạng thái `2` không tự nó chứng minh có chu trình.

```python
def co_chu_trinh_huong(do_thi):
    trang_thai = {u: 0 for u in do_thi}

    def dfs(u):
        trang_thai[u] = 1
        for v in do_thi[u]:
            if trang_thai[v] == 1:
                return True
            if trang_thai[v] == 0 and dfs(v):
                return True
        trang_thai[u] = 2
        return False

    for u in do_thi:
        if trang_thai[u] == 0 and dfs(u):
            return True
    return False


assert co_chu_trinh_huong({"A": ["B"], "B": ["C"], "C": []}) is False
assert co_chu_trinh_huong({"A": ["B"], "B": ["C"], "C": ["A"]}) is True
```

Mọi đỉnh và cạnh được xét số lần hằng định, nên thời gian là `O(V + E)`. Cài đặt giả sử mọi đỉnh xuất hiện như khóa trong `do_thi`, kể cả đỉnh không có cạnh đi ra.

## Tự kiểm tra

1. Trạng thái nào cho biết đỉnh đang thuộc đường DFS hiện tại?
2. Vì sao cạnh tới đỉnh trạng thái 2 không đủ để kết luận có chu trình?
3. Đồ thị không liên thông yếu có cần bắt đầu DFS từ mọi đỉnh chưa thăm không?

### Đáp án gợi ý

1. Trạng thái 1.
2. Đỉnh đó đã hoàn tất ở một nhánh trước; cạnh hiện tại không tạo vòng quay trên đường DFS đang chạy.
3. Có, nếu muốn kiểm tra toàn bộ đồ thị.
