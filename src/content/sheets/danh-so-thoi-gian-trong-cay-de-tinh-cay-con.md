---
title: "Tra nhanh – Đánh số DFS để truy vấn cây con"
summary: "Dùng thời điểm vào DFS để tính tổng hoặc truy vấn các nút trong một cây con."
grades: [11]
topic: "Tuyến tính hóa cây"
keywords: ["lớp 11", "DFS", "cây con", "tổng đoạn"]
lesson: "danh-so-thoi-gian-trong-cay-de-tinh-cay-con"
---

## Sáu điểm cần nhớ

- Khi DFS vừa đến v, gán tin[v] bằng bộ đếm hiện tại rồi tăng bộ đếm.
- Gán tout[v] sau khi duyệt xong mọi con của v.
- Các nút thuộc cây con v nằm trong đoạn [tin[v], tout).
- Thứ tự tiền tố ví dụ [0,1,3,4,2,5] cho cây con 1 đoạn [1,4).
- Tổng cây con v dùng Q[tout[v]] - Q[tin[v]] trên tổng tiền tố Q.
- Tạo thứ tự O(N); tổng đoạn O(1), còn cập nhật cần cấu trúc bổ sung.

Ôn [bài Tuyến tính hóa cây con](/bai-hoc/danh-so-thoi-gian-trong-cay-de-tinh-cay-con/).

