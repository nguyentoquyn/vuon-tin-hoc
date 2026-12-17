---
title: "Tra nhanh – C++17 – Giữ các giá trị trùng bằng multiset"
summary: "Chọn multiset khi cần thứ tự nhưng phải giữ nhiều lần xuất hiện."
grades: [10]
topic: "C++17 · set và multiset"
keywords: ["C++17", "STL", "multiset", "giá trị trùng", "count"]
lesson: "cpp10-stl-multiset-giu-gia-tri-trung"
---

## Ghi nhớ
- multiset duy trì thứ tự như set nhưng cho phép bản tương đương.
- Mỗi lần insert thêm một lần xuất hiện.
- count(x) trả số phần tử tương đương x.
- count có thể tốn O(log n + k) với k bản trùng.
- Duyệt n phần tử tốn O(n).
- Dùng set nếu bản trùng không có ý nghĩa.

Ôn [bài giữ các giá trị trùng bằng multiset](/bai-hoc/cpp10-stl-multiset-giu-gia-tri-trung/).
