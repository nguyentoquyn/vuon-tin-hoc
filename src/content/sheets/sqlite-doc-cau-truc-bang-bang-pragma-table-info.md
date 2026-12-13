---
title: "Tra nhanh · Đọc cấu trúc một bảng SQLite từ table_info"
summary: "Ôn các bước và điểm cần kiểm tra khi học chủ đề tra cứu cột của bảng sqlite."
grades: [10]
topic: "Tra cứu cột của bảng SQLite"
keywords: ["lớp 10","SQLite","PRAGMA","table_info","cấu trúc bảng"]
lesson: "sqlite-doc-cau-truc-bang-bang-pragma-table-info"
---

## Tra nhanh

- Dùng đúng tên bảng theo dữ liệu đang mở.
- Đọc cột `name` để biết tên dùng trong truy vấn.
- Đọc `type` để biết kiểu đã khai báo.
- Đọc `pk` để nhận diện vị trí trong khóa.
- Xem `pk = 0` là cột ngoài khóa chính.
- Dùng `table_xinfo` để xem bổ sung cột sinh hoặc cột ẩn.

Ôn [bài học](/bai-hoc/sqlite-doc-cau-truc-bang-bang-pragma-table-info/).
