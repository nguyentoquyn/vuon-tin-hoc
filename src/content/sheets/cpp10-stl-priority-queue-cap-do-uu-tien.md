---
title: "Tra nhanh – C++17 – Quản lý mức ưu tiên và thứ tự phá hòa"
summary: "Dùng pair để ưu tiên theo trường chính rồi xử lý trường phụ."
grades: [10]
topic: "C++17 · priority_queue và pair"
keywords: ["C++17", "STL", "priority_queue", "pair", "tie-break"]
lesson: "cpp10-stl-priority-queue-cap-do-uu-tien"
---

## Ghi nhớ
- pair so sánh theo thứ tự từ điển.
- greater<pair> đặt cặp nhỏ nhất ở top theo thứ tự từ điển.
- Trường thứ hai phá hòa khi trường thứ nhất bằng nhau.
- top O(1); push/emplace khấu hao O(log n), có thể O(n) khi vector cấp phát lại; pop O(log n).
- structured binding đặt tên hai trường C++17.
- Tiêu chí phá hòa khác cần comparator riêng.

Ôn [bài quản lý mức ưu tiên và thứ tự phá hòa](/bai-hoc/cpp10-stl-priority-queue-cap-do-uu-tien/).
