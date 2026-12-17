---
title: "Tra nhanh – Ghép cặp lớn nhất trên đồ thị hai phía"
summary: "Tăng số cặp bằng DFS tìm chuỗi đổi ghép hợp lệ."
grades: [11]
topic: "Thuật toán ghép cặp trên đồ thị"
keywords: ["lớp 11", "matching", "đường tăng"]
lesson: "hien-thuc-bipartite-matching"
---

## Quy trình cơ bản

- Chia đỉnh thành hai nhóm; cạnh là lựa chọn hợp lệ.
- Mỗi đỉnh ở mỗi phía chỉ thuộc một cặp.
- Tìm đường tăng để chuyển cặp cũ và thêm cặp mới.
- Dùng tập `da_xem` tránh lặp trong một lượt DFS.
- Ghép cực đại không đồng nghĩa mọi cặp đều được chọn tối ưu theo điểm.

Ôn [bài Ghép cặp hai nhóm bằng đường tăng](/bai-hoc/hien-thuc-bipartite-matching/).
