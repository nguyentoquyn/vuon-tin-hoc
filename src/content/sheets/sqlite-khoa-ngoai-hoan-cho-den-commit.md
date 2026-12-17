---
title: "Tra nhanh – khóa ngoại hoãn trong SQLite"
summary: "Khai báo khóa ngoại kiểm tra ở COMMIT và xử lý giao dịch chưa thỏa ràng buộc."
grades: [10]
topic: "Giao dịch và khóa ngoại SQLite"
keywords: ["lớp 10", "SQLite", "DEFERRABLE", "foreign key", "cheatsheet"]
lesson: "sqlite-khoa-ngoai-hoan-cho-den-commit"
---

    REFERENCES Lop(ma) DEFERRABLE INITIALLY DEFERRED

- Khóa ngoại tức thời được kiểm tra khi câu lệnh kết thúc; khóa hoãn kiểm tra ở COMMIT.
- Cần BEGIN tường minh để bổ sung dòng tham chiếu còn thiếu trước khi xác nhận.
- Bật PRAGMA foreign_keys = ON trên từng kết nối và thực hiện trước BEGIN.
- Nếu còn tham chiếu thiếu, COMMIT thất bại và transaction vẫn mở.
- Sau khi sửa dữ liệu để thỏa ràng buộc, có thể thử COMMIT lại.
- Ngoài transaction tường minh, transaction ngầm kết thúc cùng câu lệnh nên không thể trì hoãn qua câu lệnh kế tiếp.

Ôn [bài Hoãn kiểm tra khóa ngoại SQLite đến lúc COMMIT](/bai-hoc/sqlite-khoa-ngoai-hoan-cho-den-commit/).
