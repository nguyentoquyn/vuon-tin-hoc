---
title: "Tra nhanh – tìm văn bản với SQLite FTS5"
summary: "Mẫu tạo bảng toàn văn, truy vấn MATCH và giới hạn của tìm kiếm theo token."
grades: [10]
topic: "Tìm kiếm toàn văn trong SQLite"
keywords: ["lớp 10", "SQLite", "FTS5", "MATCH", "cheatsheet"]
lesson: "sqlite-tim-van-ban-toan-van-fts5"
---

    CREATE VIRTUAL TABLE BaiDoc USING fts5(tieu_de, noi_dung);
    SELECT rowid, tieu_de FROM BaiDoc
    WHERE BaiDoc MATCH 'robot AND python';

- FTS5 là mô-đun bảng ảo tìm kiếm toàn văn của SQLite.
- Dùng MATCH với tên bảng ảo để tìm theo biểu thức toàn văn.
- AND yêu cầu tài liệu chứa mọi token được nêu.
- Đặt cụm từ trong dấu ngoặc kép của biểu thức MATCH để tìm theo thứ tự token.
- Tìm theo token khác với tìm chuỗi con tùy ý ở giữa một từ.
- FTS5 có từ SQLite 3.9.0 nhưng phải có trong bản build; bảng nội dung bên ngoài cần được đồng bộ.

Ôn [bài Tìm trong văn bản bằng SQLite FTS5](/bai-hoc/sqlite-tim-van-ban-toan-van-fts5/).

