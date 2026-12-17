---
title: "Tra nhanh – Chu trình có hướng bằng DFS"
summary: "Dùng trạng thái trắng/xám/đen để phát hiện cạnh quay lại đường DFS hiện tại."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "DFS", "chu trình", "đồ thị có hướng"]
lesson: "phat-hien-chu-trinh-co-huong"
---

## Trạng thái đỉnh

- `0` chưa thăm (trắng).
- `1` đang trên đường đệ quy (xám).
- `2` đã hoàn tất (đen).
- Gặp cạnh tới đỉnh xám → có chu trình.
- Gặp cạnh tới đỉnh đen → không kết luận có chu trình từ cạnh đó.
- Bắt đầu DFS ở mọi đỉnh trắng để xét cả đồ thị.

**Độ phức tạp:** `O(V + E)` với danh sách kề.

Ôn [bài Phát hiện chu trình có hướng](/bai-hoc/phat-hien-chu-trinh-co-huong/).
