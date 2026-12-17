---
title: "Tra nhanh – sao lưu SQLite bằng Python Backup API"
summary: "Tạo snapshot qua kết nối sqlite3 và tránh chép tệp nguồn thô khi ứng dụng đang ghi."
grades: [10]
topic: "Sao lưu cơ sở dữ liệu SQLite"
keywords: ["lớp 10", "Python", "sqlite3", "backup", "cheatsheet"]
lesson: "sqlite-sao-luu-truc-tiep-bang-backup-api"
---

    nguon = sqlite3.connect("clb.db")
    dich = sqlite3.connect("clb-sao-luu.db")
    nguon.backup(dich)

- Connection.backup có từ Python 3.7; phương thức chép database từ kết nối nguồn sang kết nối đích.
- Backup API hoạt động khi database nguồn còn được client khác truy cập.
- Bản sao hoàn tất biểu diễn snapshot nhất quán của nguồn.
- Mặc định API sao lưu database main; tham số name chọn schema khác đã ATTACH.
- Chép riêng tệp .db khi ứng dụng ghi có thể bỏ WAL và không tạo snapshot nhất quán.
- Đóng cả kết nối nguồn và đích trong finally hoặc một quy trình quản lý tài nguyên phù hợp.

Ôn [bài Sao lưu SQLite đang hoạt động bằng Backup API](/bai-hoc/sqlite-sao-luu-truc-tiep-bang-backup-api/).

