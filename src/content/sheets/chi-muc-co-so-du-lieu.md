---
title: "Tra nhanh: Chỉ mục cơ sở dữ liệu"
summary: "Dùng chỉ mục để hỗ trợ tra cứu thường xuyên và cân nhắc chi phí duy trì."
grades: [11]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 11", "SQL", "INDEX", "chỉ mục", "truy vấn"]
lesson: "chi-muc-co-so-du-lieu"
---

## Mẫu SQL

```sql
CREATE INDEX idx_bang_cot ON BangDuLieu (cot_tim_kiem);
```

- Chọn cột thường dùng trong `WHERE` hoặc điều kiện nối.
- Chỉ mục có thể giúp một số truy vấn đọc ít hàng hơn.
- Chỉ mục chiếm chỗ và làm thao tác ghi cần thêm cập nhật.
- Đo/quan sát truy vấn trước khi quyết định; cách chọn kế hoạch phụ thuộc hệ quản trị.
- Chỉ mục không thay thế khóa và ràng buộc toàn vẹn.

Ôn [bài Chỉ mục cơ sở dữ liệu](/bai-hoc/chi-muc-co-so-du-lieu/).
