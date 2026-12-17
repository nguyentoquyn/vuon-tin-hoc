---
title: "Tra nhanh – C++17 – Dự trữ vector trước khi thêm nhiều phần tử"
summary: "Dùng reserve khi biết trước lượng phần tử để hạn chế cấp phát lại."
grades: [10]
topic: "C++17 · vector và bộ nhớ"
keywords: ["C++17", "STL", "vector", "reserve", "push_back"]
lesson: "cpp10-stl-reserve-chi-truoc"
---

## Ghi nhớ
- Khi thêm nhiều phần tử, vector có thể phải cấp phát lại.
- push_back có chi phí khấu hao O(1), một lần riêng lẻ có thể O(n).
- N lần thêm liên tiếp từ đầu có tổng chi phí O(n).
- Biết trước số lượng thì reserve(n) có thể giảm cấp phát lại.
- reserve không tạo phần tử và không đổi size.
- Không dựa vào chính xác mức tăng capacity giữa các lần cấp phát.

Ôn [bài dự trữ vector trước khi thêm nhiều phần tử](/bai-hoc/cpp10-stl-reserve-chi-truoc/).
