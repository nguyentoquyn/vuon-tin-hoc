---
title: "Tra nhanh về trigger ghi lịch sử"
summary: "Theo dõi trạng thái trước và sau, rồi ghi sự kiện trong cùng giao dịch."
grades: [11]
topic: "Tổ chức và tối ưu cơ sở dữ liệu"
keywords: ["lớp 11","SQL","SQLite","trigger","OLD","NEW","nhật ký"]
lesson: "sql-trigger-nhat-ky-thay-doi"
---

## Điều kiện ghi lịch sử

- **AFTER UPDATE OF** theo dõi cập nhật cột được nêu.
- **FOR EACH ROW** xét từng hàng chịu cập nhật.
- **OLD** đọc giá trị trước cập nhật.
- **NEW** đọc giá trị sau cập nhật.
- **WHEN** giới hạn trường hợp cần ghi sự kiện.
- **ROLLBACK** hủy cả thay đổi chính và dòng lịch sử của giao dịch đó.

Ôn [bài học đầy đủ](/bai-hoc/sql-trigger-nhat-ky-thay-doi/).
