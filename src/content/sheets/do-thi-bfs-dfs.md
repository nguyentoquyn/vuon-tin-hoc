---
title: "Tra nhanh – Duyệt đồ thị BFS và DFS"
summary: "So sánh hàng đợi và ngăn xếp, đánh dấu đỉnh đã thăm và đọc thứ tự duyệt."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị", "BFS", "DFS", "hàng đợi", "ngăn xếp"]
lesson: "duyet-do-thi-bfs-dfs"
---

## So sánh nhanh

| Thuật toán | Cấu trúc | Cách đi |
| --- | --- | --- |
| BFS | Hàng đợi FIFO | Thăm theo lớp khoảng cách |
| DFS | Ngăn xếp LIFO hoặc đệ quy | Đi sâu một nhánh rồi quay lại |

## Mẫu thao tác

```text
thêm đỉnh bắt đầu vào cấu trúc
đánh dấu đã thăm
trong khi cấu trúc còn phần tử:
    lấy một đỉnh
    với từng hàng xóm chưa thăm:
        đánh dấu đã thăm
        thêm hàng xóm vào cấu trúc
```

Với BFS, lấy ở đầu và thêm ở cuối hàng đợi. Với DFS, lấy trên đỉnh và thêm lên ngăn xếp. BFS tìm đường ít cạnh nhất trong đồ thị không trọng số; DFS không đảm bảo đường ngắn nhất.

Ôn [bài Duyệt đồ thị theo chiều rộng và chiều sâu](/bai-hoc/duyet-do-thi-bfs-dfs/).
