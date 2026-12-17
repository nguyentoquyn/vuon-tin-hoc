---
title: "Tra nhanh – BFS tìm đường đi ngắn nhất trên lưới"
summary: "Hàng đợi FIFO giúp duyệt các ô theo số bước tăng dần và tìm đường ít bước nhất."
grades: [8]
topic: "Duyệt trạng thái và tìm đường"
keywords: ["lớp 8", "BFS", "lưới", "hàng đợi", "đường ngắn nhất"]
lesson: "bfs-duong-di-tren-luoi"
---

## Quy trình

1. Đưa trạng thái bắt đầu vào hàng đợi, khoảng cách 0.
2. Lấy trạng thái đầu hàng đợi.
3. Nếu là đích, trả khoảng cách.
4. Thêm các ô kề hợp lệ, chưa thăm với khoảng cách `+1`.
5. Hàng đợi rỗng mà chưa tới đích → không có đường.

**BFS bảo đảm ít bước nhất** khi mọi bước có cùng chi phí. Với lưới `h × w`, thời gian/bộ nhớ tối đa `O(h × w)`.

Ôn [bài BFS trên lưới](/bai-hoc/bfs-duong-di-tren-luoi/).
