---
title: "Tra nhanh – Phát hiện truy cập ngoài biên khi gỡ lỗi"
summary: "Kiểm tra miền chỉ số và dùng sanitizer khi chạy thử để tìm lỗi truy cập bộ nhớ."
grades: [10]
topic: "C++17 · Lỗi phạm vi bộ nhớ"
keywords: ["C++17", "ngoài biên", "vector", "AddressSanitizer", "gỡ lỗi"]
lesson: "cp10-cpp17-bounds-sanitizer"
---

## Tra nhanh

- Vector n phần tử có chỉ số hợp lệ 0..n−1.
- Duyệt từ 0 dùng điều kiện `i < a.size()`.
- `a[i]` không kiểm tra biên.
- `a.at(i)` kiểm tra phạm vi và ném ngoại lệ.
- AddressSanitizer có thể phát hiện nhiều lỗi bộ nhớ khi thử.
- Sanitizer hỗ trợ debug nhưng không thay cho kiểm tra logic.

[Ôn bài học Phát hiện truy cập ngoài biên khi gỡ lỗi](/bai-hoc/cp10-cpp17-bounds-sanitizer/)