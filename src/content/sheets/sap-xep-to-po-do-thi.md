---
title: "Tra nhanh – Sắp xếp topo bằng thuật toán Kahn"
summary: "Tạo thứ tự hợp lệ cho đồ thị phụ thuộc có hướng không chu trình."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "topological sort", "DAG", "bậc vào", "Kahn"]
lesson: "sap-xep-to-po-do-thi"
---

## Thuật toán Kahn

1. Tính bậc vào của mọi đỉnh.
2. Đưa các đỉnh bậc vào 0 vào hàng đợi.
3. Lặp: lấy một đỉnh, ghi vào thứ tự; giảm bậc vào của các đỉnh kề.
4. Đỉnh nào về 0 thì thêm vào hàng đợi.
5. Nếu số đỉnh ghi được nhỏ hơn `V`, đồ thị có chu trình.

**Điều kiện:** đồ thị có hướng; có thứ tự topo khi và chỉ khi không có chu trình. Danh sách kề cho thời gian `O(V + E)`.

Ôn [bài Sắp xếp topo](/bai-hoc/sap-xep-to-po-do-thi/).
