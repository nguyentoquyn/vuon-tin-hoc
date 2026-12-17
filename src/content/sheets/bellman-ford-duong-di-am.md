---
title: "Tra nhanh – Bellman–Ford tìm đường đi ngắn nhất"
summary: "Nới lỏng mọi cạnh nhiều lượt để tìm đường ngắn nhất và phát hiện chu trình âm đi tới được."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "Bellman–Ford", "cạnh âm", "đồ thị"]
lesson: "bellman-ford-duong-di-am"
---

## Các bước

1. Đặt `d[nguồn] = 0`, các đỉnh khác là vô cùng.
2. Lặp tối đa `V - 1` lượt qua mọi cạnh `(u, v, w)`.
3. Nếu `d[u] + w < d[v]`, cập nhật `d[v]`.
4. Nếu còn cạnh cải thiện được, có chu trình âm đi tới được.

- Hỗ trợ cạnh trọng số âm; Dijkstra thì không.
- Đỉnh không tới được vẫn có khoảng cách vô cùng.
- Thời gian với danh sách cạnh: `O(VE)`.

Ôn [bài Bellman–Ford với cạnh có trọng số âm](/bai-hoc/bellman-ford-duong-di-am/).
