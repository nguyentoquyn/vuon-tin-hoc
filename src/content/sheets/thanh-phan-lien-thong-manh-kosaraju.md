---
title: "Tra nhanh – Kosaraju tìm thành phần liên thông mạnh"
summary: "DFS lấy thứ tự kết thúc, đảo cạnh rồi DFS ngược thứ tự để gom từng nhóm."
grades: [12]
topic: "Đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "Kosaraju", "SCC", "đồ thị có hướng", "DFS"]
lesson: "thanh-phan-lien-thong-manh-kosaraju"
---

## Hai lượt duyệt

1. DFS đồ thị gốc; thêm đỉnh vào danh sách khi DFS kết thúc.
2. Tạo đồ thị đảo cạnh.
3. Theo danh sách kết thúc ngược, DFS đồ thị đảo để tạo nhóm.

Hai đỉnh cùng nhóm khi đi tới được nhau theo cả hai hướng. Thời gian `O(V + E)`.

Ôn [bài Liên thông mạnh bằng Kosaraju](/bai-hoc/thanh-phan-lien-thong-manh-kosaraju/).
