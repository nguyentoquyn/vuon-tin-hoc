---
title: "Tra nhanh – C++17 – Lấy k phần tử nhỏ nhất bằng partial_sort"
summary: "Sắp phần đầu k phần tử mà không cần sắp toàn bộ dãy."
grades: [10]
topic: "C++17 · thuật toán sắp xếp"
keywords: ["C++17", "STL", "partial_sort", "top-k", "sort"]
lesson: "cpp10-stl-partial-sort-top-k"
---

## Ghi nhớ
- middle xác định số phần tử đầu cần sắp.
- Đầu đoạn chứa k phần tử nhỏ nhất theo thứ tự.
- Đuôi sau middle không được sắp xếp.
- Với k ≥ 1, partial_sort tốn O(n log(k + 1)); k = 0 chọn đoạn rỗng.
- k = n dẫn tới O(n log n).
- Dùng khi chỉ cần top-k có thứ tự.

Ôn [bài lấy k phần tử nhỏ nhất bằng partial_sort](/bai-hoc/cpp10-stl-partial-sort-top-k/).
