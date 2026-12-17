---
title: "Tra nhanh – Dinic – Tìm luồng cực đại trên mạng"
summary: "Dựng đồ thị phân lớp và tìm luồng chặn trước khi chạy BFS lại."
grades: [12]
topic: "Dinic – Tìm luồng cực đại trên mạng"
keywords: ["lớp 12","HSG Tin học","ICPC","Luồng mạng và ghép cặp","luồng cực đại","Dinic"]
lesson: "icpc-luong-dinic"
---

## Tra nhanh

- BFS bỏ cạnh dư bằng 0.
- DFS đi đúng một tầng.
- Dùng con trỏ cạnh trong pha.
- Ghi cạnh ngược khi đẩy luồng.
- Luồng chặn làm hết đường hợp lệ trong lớp.
- Cận tổng quát O(V²E).

Ôn [bài học](/bai-hoc/icpc-luong-dinic/).
