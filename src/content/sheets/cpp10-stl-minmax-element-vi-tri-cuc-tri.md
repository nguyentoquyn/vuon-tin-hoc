---
title: "Tra nhanh – C++17 – Tìm vị trí nhỏ nhất và lớn nhất cùng lúc"
summary: "Dùng minmax_element rồi kiểm tra range rỗng trước khi giải tham chiếu."
grades: [10]
topic: "C++17 · thuật toán phần tử cực trị"
keywords: ["C++17", "STL", "minmax_element", "iterator", "range"]
lesson: "cpp10-stl-minmax-element-vi-tri-cuc-tri"
---

## Ghi nhớ
- minmax_element trả iterator nhỏ nhất và lớn nhất.
- Cả hai iterator bằng end nếu đoạn rỗng.
- Kiểm tra trước khi giải tham chiếu.
- Thời gian O(n), bộ nhớ phụ O(1).
- Khi hòa, trả cực tiểu đầu tiên và cực đại cuối cùng.
- Dùng iterator trả về để giữ vị trí, không chỉ lấy giá trị.

Ôn [bài tìm vị trí nhỏ nhất và lớn nhất cùng lúc](/bai-hoc/cpp10-stl-minmax-element-vi-tri-cuc-tri/).
