---
title: "Tra nhanh – Tìm cạnh cầu với DFS và low-link"
summary: "Dùng DFS và giá trị low để tìm cạnh mà khi bỏ sẽ làm đồ thị mất kết nối."
grades: [11]
topic: "Thuật toán đồ thị nâng cao"
keywords: ["lớp 11", "cạnh cầu", "low-link"]
lesson: "tim-cau-do-thi-vo-huong"
---

## Điều kiện

- `tin[u]`: thứ tự DFS thăm `u`.
- `low[u]`: thời điểm nhỏ nhất `u` hoặc hậu duệ có thể chạm tới qua cạnh ngược.
- Với cạnh cây `(u, v)`, nếu `low[v] > tin[u]` thì `(u, v)` là cầu.
- DFS toàn bộ thành phần; tổng thời gian `O(V + E)`.
- Mã đơn giản dùng chỉ số cha chỉ đúng với đồ thị đơn; cạnh song song cần ID cạnh.

Ôn [bài Tìm cạnh cầu trong đồ thị vô hướng](/bai-hoc/tim-cau-do-thi-vo-huong/).
