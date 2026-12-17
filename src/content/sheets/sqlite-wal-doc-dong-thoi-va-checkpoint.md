---
title: "Tra nhanh – SQLite WAL và checkpoint"
summary: "Nhớ cách WAL hỗ trợ snapshot đọc, khi nào checkpoint chạy và điều gì giữ WAL dài."
grades: [10]
topic: "Nhật ký WAL trong SQLite"
keywords: ["lớp 10", "SQLite", "WAL", "checkpoint", "cheatsheet"]
lesson: "sqlite-wal-doc-dong-thoi-va-checkpoint"
---

    PRAGMA journal_mode = WAL;
    PRAGMA wal_checkpoint(PASSIVE);

- Writer nối thay đổi đã commit vào tệp -wal; reader vẫn tra cứu từ tệp cơ sở dữ liệu cùng WAL.
- Mỗi transaction đọc giữ snapshot tại mốc bắt đầu; reader thấy nhất quán khi writer commit tiếp.
- WAL cho phép reader chạy cùng writer, nhưng tại một thời điểm chỉ có một writer.
- Checkpoint chuyển các trang đã commit từ WAL về tệp cơ sở dữ liệu chính.
- Reader dài có thể chặn checkpoint tiến đến mốc cần thiết và làm WAL khó được đặt lại.
- SQLite mặc định checkpoint khoảng 1000 trang hoặc khi kết nối cuối đóng; ngưỡng có thể đổi hoặc bị tắt.

Ôn [bài Đọc đồng thời và checkpoint trong SQLite WAL](/bai-hoc/sqlite-wal-doc-dong-thoi-va-checkpoint/).
