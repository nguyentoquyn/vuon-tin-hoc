---
title: "Tra nhanh – C++17 – Tạo min-heap bằng priority_queue"
summary: "Đổi comparator để phần tử nhỏ nhất luôn nằm ở đỉnh."
grades: [10]
topic: "C++17 · priority_queue"
keywords: ["C++17", "STL", "priority_queue", "min-heap", "greater"]
lesson: "cpp10-stl-priority-queue-min-heap"
---

## Ghi nhớ
- priority_queue mặc định là max-heap.
- greater<T> tạo min-heap khi dùng với priority_queue.
- Cần các thư viện functional, queue và vector.
- top() lấy phần tử nhỏ nhất ở min-heap.
- top O(1); push/emplace khấu hao O(log n), một lần reallocation O(n); pop O(log n).
- pop bỏ top nhưng không trả giá trị.

Ôn [bài tạo min-heap bằng priority_queue](/bai-hoc/cpp10-stl-priority-queue-min-heap/).
