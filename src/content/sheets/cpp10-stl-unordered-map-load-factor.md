---
title: "Tra nhanh – C++17 – unordered_map – Hệ số tải và cách đặt trước dung lượng"
summary: "Hiểu tỷ lệ tải và thời điểm bảng băm thay đổi số bucket."
grades: [10]
topic: "C++17 · unordered_map và bộ nhớ"
keywords: ["C++17", "STL", "unordered_map", "load_factor", "bucket"]
lesson: "cpp10-stl-unordered-map-load-factor"
---

## Ghi nhớ
- load_factor = số phần tử / số bucket.
- max_load_factor đặt ngưỡng tải để bảng quyết định rehash.
- reserve(n) tính theo số phần tử dự kiến, không phải bucket.
- Số bucket chính xác do thư viện hiện thực quyết định.
- load_factor và max_load_factor là O(1).
- reserve có thể rehash và xử lý tuyến tính theo số phần tử.

Ôn [bài đọc load factor và chuẩn bị unordered_map](/bai-hoc/cpp10-stl-unordered-map-load-factor/).
