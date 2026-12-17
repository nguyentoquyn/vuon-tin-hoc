---
title: "Tra nhanh – C++17 – Viết comparator thỏa thứ tự yếu nghiêm ngặt"
summary: "Tránh comparator mơ hồ làm thuật toán sắp xếp sai hoặc không hợp lệ."
grades: [10]
topic: "C++17 · comparator"
keywords: ["C++17", "STL", "comparator", "strict weak ordering", "sort"]
lesson: "cpp10-stl-comparator-thu-tu-yeu"
---

## Ghi nhớ
- Comparator trả true khi phần tử thứ nhất đứng trước phần tử thứ hai.
- comp phải bắc cầu; quan hệ tương đương do hai chiều đều false cũng bắc cầu.
- comp(x, x) phải false.
- Dùng <= thường vi phạm quy tắc này.
- Dùng < cho tăng và > cho giảm với số thông thường.
- Thuật toán sort cần comparator hợp lệ.

Ôn [bài viết comparator thỏa thứ tự yếu nghiêm ngặt](/bai-hoc/cpp10-stl-comparator-thu-tu-yeu/).
