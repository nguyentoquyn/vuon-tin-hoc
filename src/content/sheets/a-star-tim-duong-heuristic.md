---
title: "Tra nhanh – A* – Tìm đường với hàm ước lượng heuristic"
summary: "Ưu tiên nút theo tổng chi phí đã đi và ước lượng tới đích."
grades: [11]
topic: "Thuật toán tìm đường nâng cao"
keywords: ["lớp 11", "A*", "heuristic"]
lesson: "a-star-tim-duong-heuristic"
---

## Công thức

- `g(u)`: chi phí đã đi tới `u`.
- `h(u)`: ước lượng chi phí còn lại tới đích.
- Ưu tiên `f(u) = g(u) + h(u)` nhỏ.
- Dùng trọng số không âm, đặt `h(đích) = 0` và không ước lượng vượt chi phí thật còn lại. Đưa đỉnh vào lại hàng đợi nếu tìm được đường rẻ hơn.
- Lưới bốn hướng, mỗi bước bằng nhau: Manhattan là heuristic phù hợp.

Ôn [bài A* tìm đường bằng chi phí và ước lượng](/bai-hoc/a-star-tim-duong-heuristic/).
