---
title: "Tra nhanh – C++17 – Cập nhật hoặc chèn bằng insert_or_assign"
summary: "Ghi giá trị mới cho khóa có sẵn hoặc thêm cặp khóa–giá trị."
grades: [10]
topic: "C++17 · map và cập nhật"
keywords: ["C++17", "STL", "insert_or_assign", "map"]
lesson: "cpp10-stl-map-insert-or-assign"
---

## Ghi nhớ
- insert_or_assign chèn khóa mới nếu khóa đang thiếu.
- Khóa đã có thì mapped value được gán giá trị mới.
- Kết quả gồm iterator và cờ bool.
- Cờ true nghĩa là đã chèn phần tử mới.
- Dùng try_emplace để giữ giá trị cũ khi khóa trùng.
- Thao tác trên map có độ phức tạp O(log n).

Ôn [bài cập nhật hoặc chèn bằng insert_or_assign](/bai-hoc/cpp10-stl-map-insert-or-assign/).
