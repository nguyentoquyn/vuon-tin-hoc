---
title: "Tra nhanh – Tarjan – Xử lý nhiều truy vấn LCA cùng lúc"
summary: "Trả lời khi hai đầu đã xử lý và dùng đại diện DSU để đọc tổ tiên chung."
grades: [12]
topic: "Tarjan – Xử lý nhiều truy vấn LCA cùng lúc"
keywords: ["lớp 12","HSG Tin học","ICPC","Truy vấn ngoại tuyến và dữ liệu động","offline LCA","union-find"]
lesson: "icpc-tarjan-lca-ngoai-tuyen"
---

## Tra nhanh

- Ghi câu hỏi ở cả hai đầu.
- Duyệt DFS từ gốc.
- Hợp mỗi con sau khi xong.
- Đặt ancestor ở đại diện mới.
- Chỉ trả khi đầu kia hoàn thành.
- Thực hiện một lần cho cả lô.

Ôn [bài học](/bai-hoc/icpc-tarjan-lca-ngoai-tuyen/).
