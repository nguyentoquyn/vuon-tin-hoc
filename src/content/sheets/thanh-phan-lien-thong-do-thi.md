---
title: "Tra nhanh – Tìm các thành phần liên thông"
summary: "Dùng DFS hoặc BFS để gom các đỉnh đi tới được với nhau trong đồ thị vô hướng."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị", "DFS", "BFS", "liên thông"]
lesson: "thanh-phan-lien-thong-do-thi"
---

## Đếm thành phần

1. Đặt mọi đỉnh ở trạng thái chưa thăm.
2. Lặp qua các đỉnh; gặp đỉnh chưa thăm thì bắt đầu một BFS/DFS mới.
3. Trong lượt duyệt, đánh dấu mọi đỉnh tới được và gom chúng vào cùng nhóm.
4. Mỗi lượt bắt đầu mới tạo ra một thành phần liên thông.

**Độ phức tạp:** `O(V + E)` với danh sách kề. Đồ thị có hướng cần nói rõ đang xét liên thông yếu hay liên thông mạnh.

Ôn [bài Thành phần liên thông](/bai-hoc/thanh-phan-lien-thong-do-thi/).
