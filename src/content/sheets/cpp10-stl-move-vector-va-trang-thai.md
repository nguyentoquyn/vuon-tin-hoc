---
title: "Tra nhanh – C++17 – Chuyển quyền sở hữu vector bằng move"
summary: "Hiểu std::move là cast tạo điều kiện chuyển tài nguyên chứ không tự di chuyển."
grades: [10]
topic: "C++17 · sao chép và chuyển tài nguyên"
keywords: ["C++17", "STL", "move", "vector", "value category"]
lesson: "cpp10-stl-move-vector-va-trang-thai"
---

## Ghi nhớ
- std::move là cast, không tự di chuyển dữ liệu.
- Kiểu đích có thể chọn overload move.
- Move vector thường chuyển quản lý vùng nhớ trong O(1).
- Đối tượng nguồn sau move vẫn hợp lệ.
- Trạng thái nguồn không xác định cụ thể, không giả định rỗng.
- Gán mới hoặc clear trước khi sử dụng lại theo trạng thái rỗng.

Ôn [bài chuyển quyền sở hữu vector bằng move](/bai-hoc/cpp10-stl-move-vector-va-trang-thai/).
