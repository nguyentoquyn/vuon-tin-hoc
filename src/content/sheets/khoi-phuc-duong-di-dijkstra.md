---
title: "Tra nhanh – Truy vết đường đi ngắn nhất trong Dijkstra"
summary: "Lưu đỉnh trước mỗi lần nới lỏng cạnh rồi lần ngược từ đích."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán"
keywords: ["lớp 12", "Dijkstra", "đường đi", "đỉnh trước"]
lesson: "khoi-phuc-duong-di-dijkstra"
---

## Ghi cha khi cập nhật

Khi khoảng cách mới tới v qua u tốt hơn:

    khoang_cach[v] = khoang_cach[u] + trong_so
    truoc[v] = u

Sau thuật toán:

1. Nếu khoảng cách đích là vô cùng, không có đường.
2. Bắt đầu từ đích, thêm từng đỉnh rồi chuyển sang truoc[đỉnh].
3. Dừng ở None, đảo danh sách để có thứ tự từ nguồn tới đích.

Dijkstra cần trọng số không âm. Nếu có nhiều đường đồng hạng, có thể nhận một đường ngắn nhất bất kỳ.

Ôn [bài Khôi phục đường đi sau Dijkstra](/bai-hoc/khoi-phuc-duong-di-dijkstra/).
