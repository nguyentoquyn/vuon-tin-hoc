---
title: "Tra nhanh – Tìm tổ tiên chung gần nhất (LCA) bằng Binary Lifting"
summary: "Bảng tổ tiên theo lũy thừa hai giúp truy vấn LCA trên cây."
grades: [11]
topic: "Truy vấn trên cây"
keywords: ["lớp 11", "LCA", "cây gốc", "binary lifting"]
lesson: "tim-to-tien-chung-bang-nang-luy-thua-nhi-phan"
---

## Sáu điểm cần nhớ

- Gốc có độ sâu 0; cha trực tiếp là up[0][v].
- up[k][v] là tổ tiên cách v đúng 2^k cạnh.
- Công thức: up[k][v] = up[k-1][up[k-1][v]].
- Đưa nút sâu hơn lên trước để hai nút cùng độ sâu.
- Nhảy k từ lớn xuống nhỏ khi tổ tiên của hai nút còn khác nhau.
- Tiền xử lý O(N log N), mỗi truy vấn LCA O(log N); cần đầu vào là cây có gốc.

Ôn [bài Tìm tổ tiên chung gần nhất](/bai-hoc/tim-to-tien-chung-bang-nang-luy-thua-nhi-phan/).

