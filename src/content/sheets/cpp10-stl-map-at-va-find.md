---
title: "Tra nhanh – C++17 – Đọc map an toàn bằng at và find"
summary: "Chọn cách tra cứu theo việc khóa có bắt buộc phải tồn tại hay không."
grades: [10]
topic: "C++17 · map và tra cứu"
keywords: ["C++17", "STL", "map", "at", "find"]
lesson: "cpp10-stl-map-at-va-find"
---

## Ghi nhớ
- find trả iterator tới khóa hoặc end() nếu thiếu.
- at trả tham chiếu tới mapped value.
- at ném std::out_of_range nếu khóa không tồn tại.
- Cả find và at đều không chèn khóa.
- find/at trên map cần O(log n).
- Không truy cập iterator end().

Ôn [bài đọc map an toàn bằng at và find](/bai-hoc/cpp10-stl-map-at-va-find/).
