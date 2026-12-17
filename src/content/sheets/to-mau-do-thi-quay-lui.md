---
title: "Tra nhanh – Tô màu đồ thị bằng quay lui"
summary: "Biến xung đột thành cạnh rồi gán màu bằng quay lui."
grades: [11]
topic: "Thuật toán quay lui trên đồ thị"
keywords: ["lớp 11", "tô màu", "quay lui"]
lesson: "to-mau-do-thi-quay-lui"
---

## Mẫu giải

1. Tạo một đỉnh cho mỗi đối tượng; nối cạnh giữa hai đối tượng xung đột.
2. Gán màu cho từng đỉnh, không trùng màu đỉnh kề đã gán.
3. Nếu không còn màu hợp lệ, bỏ lựa chọn trước và thử màu khác.
4. Thử hết đỉnh → thành công; cạn lựa chọn → không có cách với `k` màu.
5. Cách vét cạn có thể tốn `O(k^V)`, chỉ hợp quy mô nhỏ.

Ôn [bài Tô màu đồ thị bằng quay lui](/bai-hoc/to-mau-do-thi-quay-lui/).
