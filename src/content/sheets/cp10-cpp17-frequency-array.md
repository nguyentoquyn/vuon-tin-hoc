---
title: "Tra nhanh – Đếm tần suất bằng mảng trong C++17"
summary: "Đếm số lần xuất hiện bằng chỉ số giá trị khi miền số nguyên nhỏ và đã biết."
grades: [10]
topic: "C++17 · Bảng tần suất"
keywords: ["C++17", "tần suất", "frequency array", "đếm", "vector"]
lesson: "cp10-cpp17-frequency-array"
---

## Tra nhanh

- Tạo `count(M + 1, 0)` cho miền 0..M.
- Mỗi giá trị x cập nhật `++count[x]`.
- Kiểm tra x nằm trong miền trước khi dùng làm chỉ số.
- Bộ nhớ O(M), thời gian duyệt O(n).
- Khởi tạo/in cả bảng thêm O(M) thao tác.
- Miền lớn, thưa thì cân nhắc map hoặc unordered_map.

[Ôn bài học Đếm tần suất bằng mảng trong C++17](/bai-hoc/cp10-cpp17-frequency-array/)