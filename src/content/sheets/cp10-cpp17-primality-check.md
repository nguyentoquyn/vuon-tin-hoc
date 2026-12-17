---
title: "Tra nhanh – Thử ước an toàn tới gần giới hạn long long"
summary: "Kiểm tra nguyên tố bằng phép chia an toàn và chú ý chi phí với số lớn."
grades: [10]
topic: "C++17 · Kiểm tra nguyên tố và giới hạn số"
keywords: ["C++17", "số nguyên tố", "long long", "tránh tràn", "ước thử"]
lesson: "cp10-cpp17-primality-check"
---

## Tra nhanh

- n < 2 không phải số nguyên tố.
- Loại số chẵn trước khi thử các ước lẻ.
- Dùng d ≤ n / d thay cho d × d ≤ n.
- Ước tìm thấy cho phép dừng và trả false.
- Thời gian xấu nhất O(√n), bộ nhớ O(1).
- Số nguyên tố rất lớn có thể làm thử ước quá chậm.

[Ôn bài thử ước an toàn tới gần giới hạn long long](/bai-hoc/cp10-cpp17-primality-check/)
