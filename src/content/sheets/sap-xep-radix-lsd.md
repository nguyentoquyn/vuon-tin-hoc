---
title: "Tra nhanh – Radix Sort từ chữ số hàng đơn vị (LSD)"
summary: "Xếp ổn định theo từng chữ số rồi ghép các ngăn theo thứ tự."
grades: [12]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 12","radix sort","LSD","chữ số","sắp xếp ổn định","ngăn"]
lesson: "sap-xep-radix-lsd"
---

## Chia ngăn ổn định

- **LSD** bắt đầu ở chữ số có trọng số thấp nhất.
- **Chữ số thiếu** ở bên trái được xem như 0.
- **Thêm vào cuối ngăn** giữ thứ tự của các phần tử cùng chữ số.
- **Ghép ngăn** theo thứ tự chữ số tăng dần.
- **Số lượt d** theo số vị trí của giá trị lớn nhất.
- **Chi phí thời gian** là `O(d(n + b))` với `b` ngăn.

Ôn [bài học đầy đủ](/bai-hoc/sap-xep-radix-lsd/).
