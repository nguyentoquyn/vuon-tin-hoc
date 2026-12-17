---
title: "Tra nhanh – Đường đi ngắn nhất trên DAG"
summary: "Duyệt các đỉnh theo thứ tự topo và thư giãn cạnh đi ra từ mỗi đỉnh."
grades: [12]
topic: "Đồ thị và thuật toán đường đi"
keywords: ["lớp 12", "DAG", "thứ tự topo", "đường đi ngắn nhất"]
lesson: "duong-di-ngan-nhat-tren-dag"
---

## Các bước

1. Lấy thứ tự topo của DAG.
2. Đặt `dist[nguon] = 0`, các đỉnh khác là vô cùng.
3. Theo thứ tự topo, với cạnh `(u, v, w)`, thử `dist[u] + w`.
4. Nếu nhỏ hơn `dist[v]`, cập nhật.

- Thời gian `O(V + E)` sau khi có thứ tự topo.
- DAG có thể có cạnh âm nhưng không có chu trình.
- Thứ tự tùy ý hoặc đồ thị có chu trình làm mất bảo đảm một lượt.

Ôn [bài Đường đi trên DAG](/bai-hoc/duong-di-ngan-nhat-tren-dag/).
