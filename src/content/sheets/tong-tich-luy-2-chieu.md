---
title: "Tra nhanh – Tổng tích lũy hai chiều"
summary: "Công thức dựng bảng và tính tổng vùng chữ nhật trên lưới."
grades: [11]
topic: "Thuật toán trên lưới hai chiều"
keywords: ["lớp 11", "prefix sum 2D", "tổng lưới", "truy vấn đoạn"]
lesson: "tong-tich-luy-2-chieu"
---

## Sáu điểm cần nhớ

- P[r][c] cộng các ô có hàng nhỏ hơn r và cột nhỏ hơn c.
- Tạo bảng kích thước (H+1) × (W+1), hàng 0 và cột 0 bằng 0.
- Công thức ô mới: lưới[r][c] + trên + trái - chéo trên trái.
- Vùng truy vấn dùng chỉ số nửa mở [r1,r2) × [c1,c2).
- Tổng vùng = P[r2][c2] - P[r1][c2] - P[r2][c1] + P[r1][c1].
- Tiền xử lý O(HW), mỗi truy vấn O(1); không hỗ trợ cập nhật ô trực tiếp.

## Kiểm tra nhanh

Với lưới [[1,2],[3,4]], vùng hàng [0,2), cột [1,2) có tổng 2+4=6.

Ôn [bài Tổng tích lũy hai chiều](/bai-hoc/tong-tich-luy-2-chieu/).

