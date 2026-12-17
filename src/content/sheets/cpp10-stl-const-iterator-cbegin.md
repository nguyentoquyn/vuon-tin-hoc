---
title: "Tra nhanh – C++17 – Duyệt dữ liệu ở chế độ chỉ đọc với const_iterator"
summary: "Duyệt chỉ đọc và hạn chế sửa phần tử qua iterator."
grades: [10]
topic: "C++17 · iterator và const"
keywords: ["C++17", "STL", "const_iterator", "cbegin", "read-only"]
lesson: "cpp10-stl-const-iterator-cbegin"
---

## Ghi nhớ
- cbegin/cend luôn trả const_iterator.
- const_iterator cho phép đọc nhưng không sửa qua *it.
- Lấy iterator đầu/cuối O(1).
- Duyệt n phần tử O(n).
- Iterator chỉ đọc không tạo bản sao dữ liệu.
- Dùng iterator không const khi cần sửa phần tử.

Ôn [bài đọc container bằng const_iterator](/bai-hoc/cpp10-stl-const-iterator-cbegin/).
