---
title: "Tra nhanh – Tìm giá trị nhỏ nhất và lớn nhất trong dãy"
summary: "Khởi tạo cực trị từ phần tử đầu rồi cập nhật khi duyệt các giá trị còn lại."
grades: [10]
topic: "C++17 · Duyệt và cực trị"
keywords: ["C++17", "min", "max", "duyệt dãy", "cực trị"]
lesson: "cp10-cpp17-min-max-scan"
---

## Tra nhanh

- Chỉ tìm min/max khi dãy không rỗng.
- Khởi tạo cả hai bằng phần tử đầu.
- Duyệt từ phần tử thứ hai đến cuối.
- Cập nhật min nếu gặp giá trị nhỏ hơn.
- Cập nhật max nếu gặp giá trị lớn hơn.
- Một lượt duyệt tốn O(n) thời gian, O(1) phụ.

[Ôn bài học Tìm giá trị nhỏ nhất và lớn nhất trong dãy](/bai-hoc/cp10-cpp17-min-max-scan/)