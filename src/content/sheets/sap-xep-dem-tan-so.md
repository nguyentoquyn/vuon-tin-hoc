---
title: "Tra nhanh – Sắp xếp bằng bảng đếm khi miền giá trị nhỏ"
summary: "Dùng bảng tần số để dựng dãy có thứ tự khi miền giá trị nguyên nhỏ."
grades: [7]
topic: "Thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 7", "counting sort", "tần số", "miền giá trị"]
lesson: "sap-xep-dem-tan-so"
---

## Quy trình

1. Khởi tạo `k` ô tần số bằng 0.
2. Duyệt dãy, tăng ô tương ứng với mỗi giá trị.
3. Đi qua các ô theo thứ tự và ghi lại mỗi giá trị đúng số lần.

**Độ phức tạp:** `O(n + k)` thời gian, `O(k)` bộ nhớ. Phù hợp khi miền số nguyên nhỏ; miền quá rộng khiến bảng tốn chỗ.

Ôn [bài Sắp xếp bằng bảng đếm](/bai-hoc/sap-xep-dem-tan-so/).
