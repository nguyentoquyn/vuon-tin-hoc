---
title: "Tra nhanh – C++17 – Sắp xếp giảm dần với comparator"
summary: "Dùng greater hoặc lambda để đảo hướng thứ tự của std::sort."
grades: [10]
topic: "C++17 · sắp xếp"
keywords: ["C++17", "STL", "sort", "greater", "descending"]
lesson: "cpp10-stl-sort-giam-dan"
---

## Ghi nhớ
- sort mặc định sắp tăng theo thứ tự nhỏ trước.
- std::greater<T> tạo thứ tự giảm cho kiểu có thứ tự tự nhiên.
- Comparator phải tuân thứ tự yếu nghiêm ngặt.
- std::sort không giữ thứ tự tương đối của phần tử tương đương.
- sort cần O(n log n) so sánh.
- Dùng stable_sort nếu cần giữ thứ tự tương đương.

Ôn [bài sắp xếp giảm dần với comparator](/bai-hoc/cpp10-stl-sort-giam-dan/).
