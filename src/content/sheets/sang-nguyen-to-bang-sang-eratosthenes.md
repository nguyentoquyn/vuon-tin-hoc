---
title: "Tra nhanh – Sàng số nguyên tố Eratosthenes"
summary: "Đánh dấu bội số để liệt kê các số nguyên tố tới giới hạn n."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "số nguyên tố", "sàng", "bội số"]
lesson: "sang-nguyen-to-bang-sang-eratosthenes"
---

## Các bước

1. Tạo mảng đánh dấu từ `0` tới `n`, ban đầu là đúng.
2. Đặt dấu sai cho `0` và `1`.
3. Với mỗi `p` còn được đánh dấu, nếu `p*p <= n`, gạch các bội từ `p*p` cách nhau `p`.
4. Các vị trí còn đúng từ `2` trở lên là số nguyên tố.

- Vì sao bắt đầu ở `p*p`: bội nhỏ hơn đã bị gạch bởi ước nhỏ hơn.
- Bộ nhớ `O(n)`; thời gian xấp xỉ `O(n log log n)`.
- Dùng khi cần liệt kê nhiều số nguyên tố, thay vì chỉ kiểm tra một số.

Ôn [bài Sàng Eratosthenes](/bai-hoc/sang-nguyen-to-bang-sang-eratosthenes/).
