---
title: "Tra nhanh – Chứng minh tính đúng đắn của tìm kiếm nhị phân bằng bất biến"
summary: "Chứng minh lower bound bằng đoạn nửa mở và điều kiện đúng ở hai phía."
grades: [10]
topic: "Lập trình thi đấu · Bất biến tìm kiếm nhị phân"
keywords: ["C++17", "bất biến vòng lặp", "lower bound", "khoảng nửa mở", "chứng minh"]
lesson: "cp10-proof-loop-invariant"
---

## Tra nhanh

- Khoảng tìm kiếm là nửa mở [lo, hi).
- Mọi i < lo đã biết có a[i] < x.
- Mọi i ≥ hi đã biết có a[i] ≥ x.
- Nếu a[mid] < x, cập nhật lo = mid + 1.
- Nếu a[mid] ≥ x, cập nhật hi = mid.
- Khi lo = hi, trả lower bound trong O(log n).

[Ôn bài bất biến chứng minh khoảng tìm kiếm thu hẹp](/bai-hoc/cp10-proof-loop-invariant/)
