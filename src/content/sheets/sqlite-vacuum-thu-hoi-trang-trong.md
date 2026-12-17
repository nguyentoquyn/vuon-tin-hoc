---
title: "Tra nhanh – thu hồi trang trống với SQLite VACUUM"
summary: "Quan sát freelist, hiểu dung lượng tái sử dụng và lập điều kiện trước khi nén lại tệp."
grades: [10]
topic: "Bảo trì tệp SQLite"
keywords: ["lớp 10", "SQLite", "VACUUM", "freelist_count", "cheatsheet"]
lesson: "sqlite-vacuum-thu-hoi-trang-trong"
---

    PRAGMA freelist_count;
    VACUUM;

- DELETE thường đánh dấu trang để dùng lại; nó không nhất thiết giảm kích thước tệp.
- PRAGMA freelist_count trả số trang chưa dùng trong database.
- VACUUM dựng lại tệp chính, có thể thu hồi trang trống và giảm dung lượng.
- VACUUM cần dung lượng tạm có thể xấp xỉ gấp đôi tệp database hiện tại.
- Không chạy khi kết nối còn transaction hoặc statement đang hoạt động; thao tác cần quyền ghi.
- Chọn thời điểm bảo trì phù hợp; VACUUM có thể đổi rowid không được khai báo INTEGER PRIMARY KEY.

Ôn [bài Thu hồi trang trống bằng VACUUM trong SQLite](/bai-hoc/sqlite-vacuum-thu-hoi-trang-trong/).
