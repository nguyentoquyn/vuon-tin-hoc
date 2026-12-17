---
title: "Tra nhanh – C++17 – Chuyển quyền sở hữu bằng unique_ptr"
summary: "Dùng move để chuyển một chủ sở hữu duy nhất của tài nguyên."
grades: [10]
topic: "C++17 · smart pointer"
keywords: ["C++17", "STL", "unique_ptr", "move", "ownership"]
lesson: "cpp10-stl-unique-ptr-chuyen-quyen"
---

## Ghi nhớ
- unique_ptr giữ một quyền sở hữu duy nhất.
- unique_ptr không sao chép được.
- std::move chuyển quyền sở hữu.
- Move unique_ptr thường O(1).
- Kiểm tra nullptr trước khi giải tham chiếu nguồn đã move.
- Destructor tự giải phóng đối tượng được sở hữu.

Ôn [bài chuyển quyền sở hữu bằng unique_ptr](/bai-hoc/cpp10-stl-unique-ptr-chuyen-quyen/).
