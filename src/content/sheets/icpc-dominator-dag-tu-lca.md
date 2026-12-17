---
title: "Tra nhanh – Tìm các đỉnh bắt buộc phải đi qua trên DAG"
summary: "Dựng cây dominator bằng cách lấy LCA của các tiền nhiệm tới được."
grades: [12]
topic: "Tìm các đỉnh bắt buộc phải đi qua trên DAG"
keywords: ["lớp 12","HSG Tin học","ICPC","Bài tổng hợp HSG và ICPC","dominator tree","DAG"]
lesson: "icpc-dominator-dag-tu-lca"
---

## Tra nhanh

- Chỉ giữ đỉnh tới được từ s.
- Sắp theo thứ tự tô pô.
- Dominator của tiền nhiệm nằm trên đường gốc.
- Cha của v là LCA của các tiền nhiệm.
- Cập nhật cây sau mỗi đỉnh.
- Không dùng trực tiếp cho đồ thị có vòng.

Ôn [bài học](/bai-hoc/icpc-dominator-dag-tu-lca/).
