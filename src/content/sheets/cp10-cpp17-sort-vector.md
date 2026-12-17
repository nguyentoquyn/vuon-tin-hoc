---
title: "Tra nhanh – Sắp xếp vector bằng std::sort"
summary: "Sắp xếp dãy tăng dần bằng std::sort và nhận biết độ phức tạp cùng cách xử lý phần tử trùng."
grades: [10]
topic: "C++17 · Sắp xếp"
keywords: ["C++17", "std::sort", "sắp xếp", "vector", "độ phức tạp"]
lesson: "cp10-cpp17-sort-vector"
---

## Tra nhanh

- Nạp `<algorithm>` để dùng `std::sort`.
- Sắp xếp toàn vector bằng `sort(a.begin(), a.end())`.
- Đoạn iterator là nửa mở `[first, last)`.
- Thứ tự mặc định của số là tăng dần.
- Phần tử bằng nhau vẫn còn; sort không xóa trùng.
- std::sort dùng O(n log n) phép so sánh.

[Ôn bài học Sắp xếp vector bằng std::sort](/bai-hoc/cp10-cpp17-sort-vector/)