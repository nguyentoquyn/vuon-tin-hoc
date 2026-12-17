---
title: "Tra nhanh – Tìm vị trí đầu tiên bằng lower_bound"
summary: "Dùng lower_bound trên dãy tăng để tìm phần tử đầu tiên không nhỏ hơn giá trị cần tìm."
grades: [10]
topic: "C++17 · Tìm kiếm nhị phân"
keywords: ["C++17", "lower_bound", "tìm kiếm nhị phân", "dãy tăng", "vector"]
lesson: "cp10-cpp17-binary-search"
---

## Tra nhanh

- Dãy cần được sắp tăng theo thứ tự dùng tìm kiếm.
- `lower_bound` tìm iterator đầu tiên có giá trị >= x.
- Kiểm tra `it == end()` trước khi dùng `*it`.
- So sánh `*it == x` để xác nhận có mặt.
- Trên vector, lấy chỉ số bằng `it - begin()`.
- Tìm kiếm nhị phân tốn O(log n) phép so sánh.

[Ôn bài học Tìm vị trí đầu tiên bằng lower_bound](/bai-hoc/cp10-cpp17-binary-search/)