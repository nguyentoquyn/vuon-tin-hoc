---
title: "Tra nhanh – C++17 – Chọn thao tác theo loại iterator"
summary: "Hiểu vector hỗ trợ nhảy trực tiếp còn map chỉ đi từng bước."
grades: [10]
topic: "C++17 · loại iterator"
keywords: ["C++17", "STL", "iterator category", "random access", "map"]
lesson: "cpp10-stl-iterator-category-truy-cap"
---

## Ghi nhớ
- vector dùng random-access iterator.
- map dùng bidirectional iterator, hỗ trợ ++ và --.
- Không dùng it + k với map iterator.
- std::next/advance dùng được tổng quát nhưng chi phí tùy category.
- Nhảy k vị trí vector O(1).
- Tiến k vị trí map O(k).

Ôn [bài chọn thao tác theo loại iterator](/bai-hoc/cpp10-stl-iterator-category-truy-cap/).
