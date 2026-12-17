---
title: "Tra nhanh – C++17 – Sao chép vào đầu ra có đủ chỗ"
summary: "Chọn copy đè hoặc back_inserter nối thêm đúng với trạng thái đích."
grades: [10]
topic: "C++17 · thuật toán copy"
keywords: ["C++17", "STL", "copy", "back_inserter", "output iterator"]
lesson: "cpp10-stl-copy-output-iterator"
---

## Ghi nhớ
- copy ghi n phần tử qua output iterator.
- Ghi đè bằng dst.begin() cần sẵn n phần tử.
- back_inserter(dst) nối thêm bằng push_back.
- back_inserter giữ lại phần tử dst đang có.
- Không ghi qua begin() của vector rỗng.
- Sao chép n phần tử cần O(n) thời gian.

Ôn [bài sao chép vào đầu ra có đủ chỗ](/bai-hoc/cpp10-stl-copy-output-iterator/)
