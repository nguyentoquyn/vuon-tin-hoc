---
title: "Tra nhanh – Tính tổng đoạn bằng mảng tổng tiền tố"
summary: "Tiền xử lý tổng đầu dãy để trả lời nhanh nhiều truy vấn tổng trên đoạn liên tiếp."
grades: [10]
topic: "C++17 · Tổng tiền tố"
keywords: ["C++17", "tổng tiền tố", "prefix sum", "truy vấn đoạn", "long long"]
lesson: "cp10-cpp17-prefix-sums"
---

## Tra nhanh

- Đặt `p[0] = 0` để xử lý đoạn bắt đầu ở 1.
- Tính `p[i] = p[i - 1] + a[i]`.
- Tổng đoạn đóng [l, r] là `p[r] - p[l - 1]`.
- Tiền xử lý O(n); mỗi truy vấn O(1).
- Dùng `long long` nếu tổng có thể lớn.
- Cần `1 <= l <= r <= n`.

[Ôn bài học Tính tổng đoạn bằng mảng tổng tiền tố](/bai-hoc/cp10-cpp17-prefix-sums/)