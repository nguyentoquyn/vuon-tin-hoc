---
title: "Tra nhanh – C++17 – Lưu nhiều bản ghi chung khóa bằng multimap"
summary: "Giữ nhiều giá trị cho một khóa và duyệt các bản ghi theo nhóm."
grades: [10]
topic: "C++17 · multimap"
keywords: ["C++17", "STL", "multimap", "khóa trùng", "bản ghi"]
lesson: "cpp10-stl-multimap-nhieu-gia-tri-mot-khoa"
---

## Ghi nhớ
- multimap cho phép nhiều phần tử có khóa tương đương.
- Các khóa vẫn được duyệt theo thứ tự comparator.
- equal_range trả đoạn chứa mọi bản ghi khớp khóa.
- Tìm đoạn O(log n), đọc k kết quả thêm O(k).
- map phù hợp khi mỗi khóa chỉ có một bản ghi.
- Ghi trường phụ nếu thứ tự trong một nhóm quan trọng.

Ôn [bài lưu nhiều bản ghi chung khóa bằng multimap](/bai-hoc/cpp10-stl-multimap-nhieu-gia-tri-mot-khoa/).
