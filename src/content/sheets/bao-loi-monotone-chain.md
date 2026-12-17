---
title: "Tra nhanh – Dựng bao lồi bằng thuật toán Andrew (Monotone Chain)"
summary: "Sắp điểm rồi quét hai chiều; bỏ các điểm tạo góc không lồi."
grades: [11]
topic: "Thuật toán hình học tính toán"
keywords: ["lớp 11", "bao lồi", "cross product"]
lesson: "bao-loi-monotone-chain"
---

## Tóm tắt

- Sắp các điểm theo `(x, y)`, bỏ điểm trùng.
- Tích có hướng dương: rẽ trái; âm: rẽ phải; 0: thẳng hàng.
- Dựng đường biên dưới và trên, bỏ điểm khi cross `<= 0`.
- `O(n log n)` do sắp xếp; quét `O(n)`.
- Cách này bỏ điểm thẳng hàng nằm giữa, chỉ giữ các đỉnh biên.

Ôn [bài Bao lồi của tập điểm bằng Monotone Chain](/bai-hoc/bao-loi-monotone-chain/).
