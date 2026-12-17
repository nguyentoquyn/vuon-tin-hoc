---
title: "Tra nhanh – Kiểm thử sai khác bằng harness C++ có seed cố định"
summary: "Sinh nhiều bộ nhỏ tái lập, so lời giải tối ưu với bộ vét cạn độc lập."
grades: [10]
topic: "C++17 · Harness kiểm thử sai khác"
keywords: ["C++17", "differential testing", "mt19937", "vét cạn", "seed"]
lesson: "cp10-debug-differential-testing"
---

## Tra nhanh

- Dùng std::mt19937 với seed cố định để tái lập.
- So thuật toán nhanh với bộ vét cạn độc lập.
- Giữ kích thước nhỏ để vét cạn chạy nhanh.
- Khi lệch, in seed, lượt, mục tiêu và toàn bộ dãy.
- Thêm ca biên riêng ngoài dữ liệu ngẫu nhiên.
- Kết quả kiểm thử không thay thế chứng minh đúng.

[Ôn bài kiểm thử sai khác bằng harness c++ có seed cố định](/bai-hoc/cp10-debug-differential-testing/)
