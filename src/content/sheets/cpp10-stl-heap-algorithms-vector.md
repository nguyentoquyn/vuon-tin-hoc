---
title: "Tra nhanh – C++17 – Dùng thuật toán heap trên vector"
summary: "Tạo và cập nhật heap khi cần giữ phần tử lớn nhất ở đầu dãy."
grades: [10]
topic: "C++17 · thuật toán heap"
keywords: ["C++17", "STL", "make_heap", "push_heap", "pop_heap"]
lesson: "cpp10-stl-heap-algorithms-vector"
---

## Ghi nhớ
- make_heap tạo max-heap trên đoạn iterator ngẫu nhiên.
- Phần tử lớn nhất nằm ở front.
- Sau push_back cần push_heap để khôi phục heap.
- pop_heap chuyển top ra cuối, chưa giảm size.
- Gọi pop_back sau pop_heap để xóa top.
- make_heap O(n); push_heap/pop_heap O(log n).

Ôn [bài dùng thuật toán heap trên vector](/bai-hoc/cpp10-stl-heap-algorithms-vector/).
