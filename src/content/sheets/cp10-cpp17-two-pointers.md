---
title: "Tra nhanh – Đếm cặp có tổng bằng x kể cả giá trị trùng"
summary: "Hai con trỏ trên dãy đã sắp xếp đếm các cặp chỉ số khác nhau."
grades: [10]
topic: "C++17 · Hai con trỏ đếm cặp"
keywords: ["C++17", "hai con trỏ", "đếm cặp", "giá trị trùng", "dãy sắp xếp"]
lesson: "cp10-cpp17-two-pointers"
---

## Tra nhanh

- Sắp dãy tăng trước khi dùng hai con trỏ.
- Tổng nhỏ hơn x: bỏ cả nhóm trùng ở đầu.
- Tổng lớn hơn x: bỏ cả nhóm trùng ở cuối.
- Hai nhóm khác giá trị: cộng số lượng trái × phải.
- Hai giá trị biên bằng nhau: cộng m × (m − 1) / 2.
- Kết quả tối đa n(n−1)/2 phải vừa long long; chia trước khi nhân nhóm bằng nhau.

[Ôn bài đếm cặp có tổng bằng x kể cả giá trị trùng](/bai-hoc/cp10-cpp17-two-pointers/)
