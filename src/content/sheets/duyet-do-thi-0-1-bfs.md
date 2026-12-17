---
title: "Tra nhanh – BFS 0–1 – Tìm đường đi ngắn nhất với trọng số 0 hoặc 1"
summary: "Tìm đường ngắn khi mọi cạnh chỉ có trọng số 0 hoặc 1."
grades: [11]
topic: "Thuật toán đường đi ngắn trên đồ thị"
keywords: ["lớp 11", "0-1 BFS", "deque"]
lesson: "duyet-do-thi-0-1-bfs"
---

## Quy tắc deque

- Điều kiện: mỗi cạnh có trọng số 0 hoặc 1.
- Khởi tạo khoảng cách nguồn bằng 0.
- Cạnh 0: `appendleft`.
- Cạnh 1: `append`.
- Cạnh trọng số tổng quát: cân nhắc Dijkstra.

Ôn [bài Tìm đường trên đồ thị trọng số 0–1 bằng BFS hai đầu](/bai-hoc/duyet-do-thi-0-1-bfs/).
