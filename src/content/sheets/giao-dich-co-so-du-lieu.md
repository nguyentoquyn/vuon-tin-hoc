---
title: "Tra nhanh – Giao dịch cơ sở dữ liệu"
summary: "Dùng BEGIN, COMMIT và ROLLBACK để giữ dữ liệu nhất quán khi có lỗi."
grades: [11]
topic: "Chuyên đề lựa chọn Tin học ứng dụng: cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "giao dịch", "COMMIT", "ROLLBACK"]
lesson: "giao-dich-co-so-du-lieu"
---

## Mẫu xử lý

```sql
CREATE TABLE SuKien(ma TEXT PRIMARY KEY, cho INTEGER CHECK(cho >= 0));
INSERT INTO SuKien VALUES ('A',2);
BEGIN;
UPDATE SuKien SET cho = cho - 1 WHERE ma = 'A' AND cho > 0;
SELECT cho FROM SuKien;
ROLLBACK;
SELECT cho FROM SuKien;
```

- `BEGIN`: bắt đầu nhóm thay đổi.
- `COMMIT`: xác nhận tất cả thay đổi.
- `ROLLBACK`: hủy thay đổi chưa xác nhận khi một bước thất bại.
- Kiểm tra số hàng bị tác động trước khi quyết định `COMMIT`.

Ôn [bài Giao dịch cơ sở dữ liệu](/bai-hoc/giao-dich-co-so-du-lieu/).
