---
title: "Tra nhanh – C++17 – Hiểu đoạn iterator nửa mở"
summary: "Đọc quy ước [first, last) dùng chung cho thuật toán STL."
grades: [10]
topic: "C++17 · iterator và range"
keywords: ["C++17", "STL", "iterator", "half-open", "begin", "end"]
lesson: "cpp10-stl-iterator-doan-nua-mo"
---

## Ghi nhớ
- STL thường dùng đoạn [first, last).
- first được xét; last nằm ngay sau đoạn và không được giải tham chiếu.
- Đoạn rỗng khi first == last.
- Khoảng cách đoạn chính là số phần tử được duyệt.
- Khoảng cách vector O(1); iterator tiến có thể cần O(n).
- Quy ước nửa mở giúp dùng end() an toàn làm mốc.

Ôn [bài hiểu đoạn iterator nửa mở](/bai-hoc/cpp10-stl-iterator-doan-nua-mo/).
