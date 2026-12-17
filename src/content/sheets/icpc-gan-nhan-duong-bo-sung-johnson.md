---
title: "Tra nhanh – Thuật toán Johnson – Đổi trọng số cạnh để dùng Dijkstra"
summary: "Biến cạnh âm thành không âm và khôi phục khoảng cách gốc."
grades: [12]
topic: "Thuật toán Johnson – Đổi trọng số cạnh để dùng Dijkstra"
keywords: ["lớp 12","HSG Tin học","ICPC","Đồ thị nâng cao","Johnson","thế đỉnh"]
lesson: "icpc-gan-nhan-duong-bo-sung-johnson"
---

## Tra nhanh

- Nguồn phụ nối 0 đến mọi đỉnh.
- Bellman–Ford tìm h và phát hiện chu trình âm.
- Đổi cạnh thành w+h(u)−h(v).
- Dùng Dijkstra với trọng số mới.
- Khôi phục khoảng cách gốc bằng d=d'−h(a)+h(b).
- Giữ trạng thái không tới được.

Ôn [bài học](/bai-hoc/icpc-gan-nhan-duong-bo-sung-johnson/).
