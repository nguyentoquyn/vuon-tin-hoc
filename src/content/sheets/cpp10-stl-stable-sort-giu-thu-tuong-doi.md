---
title: "Tra nhanh – C++17 – Giữ thứ tự tương đối bằng stable_sort"
summary: "Dùng stable_sort khi phần tử bằng nhau cần giữ thứ tự đầu vào."
grades: [10]
topic: "C++17 · sắp xếp ổn định"
keywords: ["C++17", "STL", "stable_sort", "sort", "stability"]
lesson: "cpp10-stl-stable-sort-giu-thu-tuong-doi"
---

## Ghi nhớ
- stable_sort giữ thứ tự tương đối của phần tử tương đương.
- sort không bảo đảm tính ổn định.
- Comparator xác định phần tử nào được xem là tương đương.
- Có đủ bộ nhớ, stable_sort dùng O(n log n) so sánh.
- Bộ nhớ phụ có thể O(n).
- Dùng khi thứ tự ban đầu của nhóm bằng nhau có ý nghĩa.

Ôn [bài giữ thứ tự tương đối bằng stable_sort](/bai-hoc/cpp10-stl-stable-sort-giu-thu-tuong-doi/).
