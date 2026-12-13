---
title: "Tra nhanh về điểm lưu trong giao dịch"
summary: "Quay về mốc đã đặt, đóng điểm lưu và xác nhận giao dịch ngoài đúng lúc."
grades: [11]
topic: "Giao dịch cơ sở dữ liệu"
keywords: ["lớp 11","SQL","SQLite","SAVEPOINT","ROLLBACK TO","RELEASE"]
lesson: "sql-diem-luu-savepoint"
---

## Làm việc với điểm lưu

- **BEGIN** mở giao dịch ngoài trong mẫu này.
- **SAVEPOINT tên** tạo mốc quay lui trong giao dịch.
- **ROLLBACK TO tên** hủy thao tác kể từ mốc và giữ giao dịch mở.
- **Mốc sau ROLLBACK TO** vẫn còn ở SQLite cho tới khi được đóng hoặc giao dịch kết thúc.
- **RELEASE tên** bỏ điểm lưu trong giao dịch.
- **COMMIT** xác nhận phần thay đổi còn lại của giao dịch ngoài.

Ôn [bài học đầy đủ](/bai-hoc/sql-diem-luu-savepoint/).
