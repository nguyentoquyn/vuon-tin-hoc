---
title: "Tra nhanh – Kruskal tìm cây khung nhỏ nhất"
summary: "Sắp cạnh tăng dần, chỉ thêm cạnh nối hai thành phần khác nhau cho đến khi đủ V−1 cạnh."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "Kruskal", "cây khung", "đồ thị"]
lesson: "kruskal-cay-khung-nho-nhat"
---

## Quy trình

1. Sắp các cạnh theo trọng số tăng dần.
2. Thử từng cạnh `(u, v)` theo thứ tự.
3. Nếu `u` và `v` ở hai nhóm khác nhau, chọn cạnh và hợp nhất nhóm.
4. Dừng khi có `V - 1` cạnh.

- Bỏ cạnh nối hai đỉnh cùng nhóm vì cạnh ấy tạo chu trình.
- Nếu chọn chưa đủ `V - 1` cạnh, đồ thị không liên thông.
- Thời gian chủ yếu là sắp cạnh: `O(E log E)`.

Ôn [bài Tìm cây khung nhỏ nhất bằng Kruskal](/bai-hoc/kruskal-cay-khung-nho-nhat/).
