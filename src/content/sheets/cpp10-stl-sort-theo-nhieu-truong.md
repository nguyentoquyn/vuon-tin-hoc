---
title: "Tra nhanh – C++17 – Sắp xếp bản ghi theo nhiều tiêu chí"
summary: "Viết comparator có tiêu chí chính và quy tắc phá hòa rõ ràng."
grades: [10]
topic: "C++17 · comparator và bản ghi"
keywords: ["C++17", "STL", "sort", "comparator", "tie-break"]
lesson: "cpp10-stl-sort-theo-nhieu-truong"
---

## Ghi nhớ
- Xác định tiêu chí chính trước.
- Chỉ xét tiêu chí phụ khi tiêu chí chính tương đương.
- Mỗi nhánh so sánh phải dùng quan hệ nghiêm ngặt.
- Sort n bản ghi tốn O(n log n) so sánh.
- Comparator số đơn giản thường O(1).
- Viết thứ tự phá hòa để kết quả nhất quán.

Ôn [bài sắp xếp bản ghi theo nhiều tiêu chí](/bai-hoc/cpp10-stl-sort-theo-nhieu-truong/).
