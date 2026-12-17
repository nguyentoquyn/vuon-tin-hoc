---
title: "Tra nhanh – Tìm đỉnh khớp với DFS và low-link"
summary: "Tìm đỉnh có nhánh DFS không vòng được về tổ tiên, với quy tắc riêng cho gốc."
grades: [12]
topic: "Điểm khớp và độ bền kết nối"
keywords: ["lớp 12", "điểm khớp", "DFS", "low-link", "đồ thị vô hướng"]
lesson: "tim-diem-khop-trong-do-thi-vo-huong"
---

## Tra nhanh

- Theo dõi thời điểm thăm `tin` trong DFS.
- Cập nhật `low` từ cạnh ngược và từ các cây con đã duyệt.
- Bỏ cạnh cây dẫn về cha khi xét cạnh ngược.
- Đỉnh ngoài gốc là điểm khớp nếu một con có `low[con] >= tin[đỉnh]`.
- Gốc là điểm khớp khi có từ hai con DFS.
- Xét mỗi cây DFS nếu đồ thị có nhiều thành phần.

Ôn [bài học](/bai-hoc/tim-diem-khop-trong-do-thi-vo-huong/).
