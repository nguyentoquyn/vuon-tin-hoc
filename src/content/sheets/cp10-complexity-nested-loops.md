---
title: "Tra nhanh – Đếm thao tác trong vòng lặp lồng nhau"
summary: "Phân tích hai vòng lặp độc lập và vòng tam giác để phân biệt O(nm) với O(n²)."
grades: [10]
topic: "Độ phức tạp · Vòng lặp lồng nhau"
keywords: ["C++17", "độ phức tạp", "vòng lặp lồng nhau", "O(nm)", "O(n²)"]
lesson: "cp10-complexity-nested-loops"
---

## Tra nhanh

- Giới hạn độc lập n và m tạo n×m lượt.
- Khi n và m cùng cỡ, O(nm) có thể viết O(n²).
- Nếu vòng trong phụ thuộc i, hãy cộng theo từng i.
- `j < i` cho tổng 0+1+...+(n−1).
- Tổng tam giác n(n−1)/2 thuộc O(n²).
- Số vòng không quyết định bộ nhớ phụ.

[Ôn bài học Đếm thao tác trong vòng lặp lồng nhau](/bai-hoc/cp10-complexity-nested-loops/)