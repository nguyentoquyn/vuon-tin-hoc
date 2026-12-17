---
title: "Tra nhanh – kiểu chặt trong SQLite STRICT"
summary: "Chọn kiểu cột hợp lệ và dự đoán chuyển đổi dữ liệu trong bảng STRICT."
grades: [10]
topic: "Kiểu dữ liệu trong SQLite"
keywords: ["lớp 10", "SQLite", "STRICT", "INTEGER", "TEXT"]
lesson: "sqlite-strict-rang-buoc-kieu-du-lieu"
---

    CREATE TABLE DiemBai (
      ma INTEGER PRIMARY KEY,
      diem INTEGER NOT NULL CHECK (diem BETWEEN 0 AND 10)
    ) STRICT;

- STRICT được khai báo ở cuối định nghĩa của từng bảng, không bật cho toàn cơ sở dữ liệu.
- Cần SQLite phiên bản 3.37.0 trở lên để nhận cú pháp STRICT.
- Các tên kiểu hợp lệ gồm INT, INTEGER, REAL, TEXT, BLOB và ANY.
- SQLite vẫn chuyển kiểu nếu phép chuyển giữ nguyên giá trị, như chuỗi số 8 sang INTEGER.
- Giá trị không chuyển lossless sang kiểu cột sẽ bị từ chối; CHECK vẫn kiểm tra miền giá trị.
- ANY trong bảng STRICT giữ lớp lưu trữ ban đầu, còn TEXT biểu thị dữ liệu văn bản.

Ôn [bài Kiểm soát kiểu dữ liệu bằng bảng STRICT của SQLite](/bai-hoc/sqlite-strict-rang-buoc-kieu-du-lieu/).
