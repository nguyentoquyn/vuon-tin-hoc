---
title: "Tra nhanh – C++17 – Lấy ưu tiên lớn nhất bằng priority_queue"
summary: "Dùng max-heap mặc định để luôn lấy phần tử lớn nhất trước."
grades: [10]
topic: "C++17 · priority_queue"
keywords: ["C++17", "STL", "priority_queue", "heap", "max-heap"]
lesson: "cpp10-stl-priority-queue-max-heap"
---

## Ghi nhớ
- priority_queue<int> mặc định là max-heap.
- top() đọc phần tử lớn nhất.
- push thêm; pop loại top và không trả giá trị.
- Kiểm tra empty trước khi gọi top hoặc pop.
- top O(1); push/emplace khấu hao O(log n), một lần cấp phát lại O(n); pop O(log n).
- Heap không giữ toàn bộ dãy theo thứ tự duyệt.

Ôn [bài lấy ưu tiên lớn nhất bằng priority_queue](/bai-hoc/cpp10-stl-priority-queue-max-heap/).
