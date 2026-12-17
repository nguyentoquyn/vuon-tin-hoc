---
title: "Tra nhanh – C++17 – Vì sao không thể sửa trực tiếp khóa trong std::map?"
summary: "Hiểu khóa map là const để cấu trúc thứ tự vẫn hợp lệ."
grades: [10]
topic: "C++17 · map và iterator"
keywords: ["C++17", "STL", "map", "const key", "iterator"]
lesson: "cpp10-stl-map-khoa-la-const"
---

## Ghi nhớ
- Khóa trong phần tử map là const.
- Iterator có thể sửa mapped value nhưng không sửa khóa.
- Sửa khóa tại chỗ có thể phá invariant thứ tự.
- Tìm khóa đích trước khi xóa nguồn để không mất dữ liệu khi trùng.
- Map thao tác O(log n); sao chép mapped string dài L thêm O(L).
- Structured binding tham chiếu có khóa chỉ đọc.

Ôn [bài vì sao không sửa trực tiếp khóa trong map](/bai-hoc/cpp10-stl-map-khoa-la-const/).
