---
title: "Sao lưu SQLite đang hoạt động bằng Backup API"
summary: "Dùng phương thức backup của Python sqlite3 để tạo snapshot nhất quán khi cơ sở dữ liệu vẫn được truy cập."
grades: [10]
topic: "Sao lưu cơ sở dữ liệu SQLite"
keywords: ["lớp 10", "Python", "sqlite3", "backup API", "snapshot"]
---

## Sau bài này

- Chọn API sao lưu thay cho việc chép tệp cơ sở dữ liệu đang được ghi.
- Mở kết nối nguồn và đích rồi gọi phương thức backup của sqlite3.
- Giải thích bản sao là snapshot của một trạng thái cơ sở dữ liệu.

## Sao lưu qua chính SQLite

Tệp cơ sở dữ liệu đang được mở có thể còn thay đổi và có thể dùng WAL. Chỉ chép riêng tệp .db trong lúc ứng dụng ghi không yêu cầu SQLite tạo snapshot nhất quán; thay đổi đã commit có thể còn nằm trong tệp WAL. API backup đọc cơ sở dữ liệu qua kết nối SQLite và chép nội dung sang một kết nối đích. Phương thức Connection.backup của Python sqlite3 có từ Python 3.7 trở lên. Nó hoạt động khi các client khác vẫn đang truy cập cơ sở dữ liệu. Xem [tài liệu Backup API của SQLite](https://www.sqlite.org/backup.html) và [Connection.backup của Python](https://docs.python.org/3/library/sqlite3.html#sqlite3.Connection.backup).

## Ví dụ: sao lưu trước khi cập nhật dữ liệu

Mã sau giả sử tệp clb.db đã tồn tại, ứng dụng có quyền ghi vào thư mục đích, và Python có mô-đun sqlite3:

    import sqlite3

    nguon = sqlite3.connect("clb.db")
    dich = sqlite3.connect("clb-sao-luu.db")
    try:
        nguon.backup(dich)
    finally:
        dich.close()
        nguon.close()

Phương thức backup chép database main từ kết nối nguồn sang kết nối đích. Nếu cần lưu một tệp gắn khác, API có tham số name để chọn database tương ứng. Đích trở thành bản snapshot nhất quán của nguồn sau khi thao tác hoàn thành. Đóng kết nối trong finally để xử lý tài nguyên ngay cả khi có lỗi.

## Luyện tập

1. Ứng dụng vẫn ghi vào clb.db ở chế độ WAL. Vì sao không nên chỉ dùng lệnh chép tệp clb.db để tạo bản sao trực tiếp?
2. Trong ví dụ, kết nối nào nhận bản sao và lời gọi nào thực hiện công việc sao lưu?

### Đáp án gợi ý

1. Tệp .db có thể chưa chứa thay đổi mới trong WAL; chép riêng nó khi database đang hoạt động không tạo snapshot qua SQLite và có thể bỏ sót dữ liệu nhất quán.
2. dich nhận bản sao; nguon.backup(dich) sao chép database main từ nguồn sang đích.

Xem [cheatsheet của bài](/cheatsheet/sqlite-sao-luu-truc-tiep-bang-backup-api/).

