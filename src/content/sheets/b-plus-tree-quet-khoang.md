---
title: "Tra nhanh · B+ tree quét nhanh một khoảng khóa"
summary: "Nhớ vai trò trang trong và cách đọc khoảng qua các trang lá."
grades: [12]
topic: "Chỉ mục phân trang cho truy vấn khoảng"
keywords: ["lớp 12", "B+ tree", "chỉ mục", "truy vấn khoảng"]
lesson: "b-plus-tree-quet-khoang"
---

## Tra cứu nhanh

- Nút trong chứa khóa phân cách và con trỏ chọn nhánh.
- Trang lá chứa khóa cùng vị trí bản ghi tương ứng.
- Tìm điểm bắt đầu bằng một đường đi từ gốc xuống lá.
- Quét lá theo liên kết để lấy khóa trong khoảng tăng dần.
- Dừng khi khóa kế tiếp vượt cận trên của truy vấn.
- B+ tree thường giúp giảm lượt đọc trang; cập nhật vẫn phải duy trì chỉ mục.

Ôn [bài học](/bai-hoc/b-plus-tree-quet-khoang/).
