---
title: "Tra nhanh – Kiểm tra một đỉnh có nằm trên đường đi giữa hai đỉnh"
summary: "Dùng đẳng thức khoảng cách để kiểm tra một đỉnh thuộc đường đơn."
grades: [12]
topic: "Kiểm tra một đỉnh có nằm trên đường đi giữa hai đỉnh"
keywords: ["lớp 12","HSG Tin học","ICPC","Cây và truy vấn ngoại tuyến","tree path","distance"]
lesson: "icpc-cay-moi-nhan-tu-lca"
---

## Tra nhanh

- D lưu khoảng cách từ gốc.
- LCA loại phần đường chung hai lần.
- So dist(a,x)+dist(x,b) với dist(a,b).
- Cạnh phải dương cho phép so theo trọng số.
- Kiểm tra hình học cây bằng số cạnh nếu có cạnh 0.
- Nâng nhị phân cho O(log V) mỗi LCA.

Ôn [bài học](/bai-hoc/icpc-cay-moi-nhan-tu-lca/).
