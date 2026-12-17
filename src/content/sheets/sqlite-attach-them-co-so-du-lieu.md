---
title: "Tra nhanh – gắn tệp SQLite bằng ATTACH"
summary: "Gắn tệp thành schema có bí danh, truy vấn rõ nguồn và nhớ giới hạn giao dịch nhiều tệp."
grades: [10]
topic: "Làm việc với nhiều tệp SQLite"
keywords: ["lớp 10", "SQLite", "ATTACH DATABASE", "schema", "cheatsheet"]
lesson: "sqlite-attach-them-co-so-du-lieu"
---

    ATTACH DATABASE 'thu_vien.db' AS thu_vien;
    SELECT * FROM thu_vien.BaiHoc;
    DETACH DATABASE thu_vien;

- ATTACH mở thêm tệp SQLite trong cùng kết nối, không tự sao chép dữ liệu.
- Tên sau AS là bí danh schema để dùng ở tiền tố bảng.
- Dùng schema.tên_bảng như thu_vien.BaiHoc khi truy vấn nhiều tệp.
- DETACH gỡ schema đã gắn khỏi kết nối.
- Commit nhiều tệp atomic chung chỉ khi main không phải :memory: và journal mode không phải WAL.
- Trong WAL, từng tệp vẫn atomic riêng; sự cố có thể để các tệp ở trạng thái commit khác nhau.

Ôn [bài Truy vấn nhiều tệp SQLite bằng ATTACH DATABASE](/bai-hoc/sqlite-attach-them-co-so-du-lieu/).
