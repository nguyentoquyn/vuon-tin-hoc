---
title: "Tra nhanh – Cây Steiner – Nối các đỉnh cho trước với chi phí nhỏ nhất"
summary: "Gộp hai nhóm đỉnh bắt buộc tại một đỉnh chung, rồi lan chi phí bằng Dijkstra đa nguồn."
grades: [12]
topic: "Cây Steiner – Nối các đỉnh cho trước với chi phí nhỏ nhất"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","Steiner tree","Dreyfus–Wagner","DP tập con"]
lesson: "icpc-steiner-tree-tap-con-nho"
---

## Tra nhanh

- Cần đồ thị vô hướng có giá cạnh không âm.
- DP theo tập terminal và đỉnh nối thêm.
- Tập một terminal bắt đầu bằng 0 tại terminal đó.
- Gộp tại u. Trong chứng minh, u là terminal đầu tiên gặp hoặc chỗ tách hai nhánh chứa terminal đầu tiên.
- Dijkstra đa nguồn lan chi phí sau khi gộp.
- Cận theo 3^k phù hợp khi số terminal nhỏ.

Ôn [bài học](/bai-hoc/icpc-steiner-tree-tap-con-nho/).
