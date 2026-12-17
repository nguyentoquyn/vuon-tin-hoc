---
title: "Tra nhanh – Tô hai màu và kiểm tra đồ thị hai phía"
summary: "Tô các đỉnh bằng hai màu đối nhau trên mọi cạnh; phát hiện xung đột bằng BFS."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị", "BFS", "hai phía", "tô màu"]
lesson: "kiem-tra-do-thi-hai-phia"
---

## BFS tô màu

Xét đồ thị vô hướng. Mỗi cạnh phải nối hai đỉnh khác màu.

1. Mỗi đỉnh ban đầu chưa có màu.
2. Với mỗi đỉnh chưa màu, tô màu 0 và bắt đầu BFS mới.
3. Mỗi hàng xóm chưa màu nhận màu đối diện.
4. Nếu hai đỉnh kề có cùng màu, đồ thị không hai phía.
5. Nếu mọi thành phần đều không xung đột, đồ thị hai phía.

**Độ phức tạp:** `O(V + E)`. Đồ thị hai phía không có chu trình lẻ.

Ôn [bài Kiểm tra đồ thị hai phía](/bai-hoc/kiem-tra-do-thi-hai-phia/).
