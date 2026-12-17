---
title: "Tra nhanh – UPSERT theo khóa trong SQLite"
summary: "Chèn nếu khóa mới và cập nhật các cột được chọn khi khóa trùng."
grades: [11]
topic: "Ghi bản ghi theo khóa duy nhất"
keywords: ["lớp 11", "SQLite", "UPSERT", "ON CONFLICT", "excluded"]
lesson: "sql-chen-hoac-cap-nhat-khi-trung-khoa"
---

## Tra nhanh

- Chọn khóa chính hoặc tổ hợp có ràng buộc duy nhất.
- Viết `INSERT` với danh sách cột rõ ràng.
- Dùng `ON CONFLICT (cột_khóa)` để chỉ xung đột cần xử lý.
- Trong `DO UPDATE SET`, lấy giá trị đề nghị từ `excluded`.
- Chỉ đưa các trường cần cập nhật vào `SET`.
- Thử trường hợp khóa mới và trường hợp khóa đã tồn tại.

Ôn [bài học](/bai-hoc/sql-chen-hoac-cap-nhat-khi-trung-khoa/).
