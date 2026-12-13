---
title: "Tra nhanh: Giao dịch cơ sở dữ liệu"
summary: "Dùng BEGIN, COMMIT và ROLLBACK để giữ dữ liệu nhất quán khi có lỗi."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "giao dịch", "COMMIT", "ROLLBACK"]
lesson: "giao-dich-co-so-du-lieu"
---

## Mẫu xử lý

```sql
BEGIN;
UPDATE TaiKhoan SET so_du = so_du - 100 WHERE ma_tk = 'A';
UPDATE TaiKhoan SET so_du = so_du + 100 WHERE ma_tk = 'B';
COMMIT;
```

- `BEGIN`: bắt đầu nhóm thay đổi.
- `COMMIT`: xác nhận tất cả thay đổi.
- `ROLLBACK`: hủy thay đổi chưa xác nhận khi một bước thất bại.
- Kiểm tra số hàng bị tác động trước khi quyết định `COMMIT`.

Ôn [bài Giao dịch cơ sở dữ liệu](/bai-hoc/giao-dich-co-so-du-lieu/).
