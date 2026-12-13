---
title: "Hoãn kiểm tra khóa ngoại SQLite đến lúc COMMIT"
summary: "Dùng ràng buộc khóa ngoại hoãn để tạo các bản ghi liên quan trong cùng một giao dịch."
grades: [10]
topic: "Giao dịch và khóa ngoại SQLite"
keywords: ["lớp 10", "SQLite", "khóa ngoại", "DEFERRABLE", "COMMIT"]
---

## Sau bài này

- Phân biệt khóa ngoại kiểm tra ngay với khóa ngoại được hoãn.
- Khai báo DEFERRABLE INITIALLY DEFERRED và sắp xếp các thao tác trong một transaction.
- Dự đoán kết quả COMMIT khi quan hệ tham chiếu vẫn còn thiếu.

## Kiểm tra ở cuối giao dịch

Khóa ngoại thường được kiểm tra ngay sau câu lệnh thay đổi dữ liệu. Một ràng buộc DEFERRABLE INITIALLY DEFERRED cho phép tạm thời có trạng thái chưa khớp trong giao dịch tường minh; SQLite kiểm tra lại khi COMMIT. Điều này hữu ích khi cần tạo nhiều dòng có tham chiếu lẫn nhau hoặc nhập dữ liệu theo thứ tự chưa thể thỏa mãn kiểm tra tức thời.

Ứng dụng phải bật hỗ trợ khóa ngoại cho từng kết nối bằng PRAGMA foreign_keys = ON trước khi bắt đầu giao dịch. Nếu đến COMMIT vẫn thiếu dòng cha, COMMIT thất bại và giao dịch vẫn mở để ứng dụng sửa dữ liệu hoặc hoàn tác. Ngoài một transaction tường minh, giao dịch ngầm kết thúc cùng câu lệnh nên không tạo được khoảng thời gian để bổ sung dữ liệu sau đó. Xem [tài liệu SQLite về khóa ngoại](https://www.sqlite.org/foreignkeys.html).

## Ví dụ: nhập thành viên trước lớp

    PRAGMA foreign_keys = ON;

    CREATE TABLE Lop (
      ma TEXT PRIMARY KEY
    );

    CREATE TABLE ThanhVien (
      ma TEXT PRIMARY KEY,
      ma_lop TEXT NOT NULL REFERENCES Lop(ma)
        DEFERRABLE INITIALLY DEFERRED
    );

Giả sử các bảng ban đầu rỗng. Kết nối bật foreign_keys trước transaction, rồi thực hiện:

    BEGIN;
    INSERT INTO ThanhVien VALUES ('H03', '10A');
    INSERT INTO Lop VALUES ('10A');
    COMMIT;

Lệnh chèn thành viên tạm thời chưa có lớp, nhưng đến COMMIT thì lớp 10A đã tồn tại nên giao dịch hợp lệ. Nếu bỏ INSERT INTO Lop, COMMIT bị từ chối; ứng dụng vẫn ở trong giao dịch cho đến khi thêm lớp rồi COMMIT hoặc ROLLBACK.

## Luyện tập

1. Nếu bảng lớp 10A được thêm sau thành viên nhưng trước COMMIT, transaction có thể hoàn tất không?
2. Nếu COMMIT thất bại vì còn thiếu lớp, giao dịch tự đóng ngay hay vẫn mở để sửa?

### Đáp án gợi ý

1. Có, miễn là khóa ngoại được bật trước BEGIN và các giá trị tham chiếu khớp khi COMMIT chạy.
2. Vẫn mở. Ứng dụng có thể thêm dòng lớp còn thiếu rồi thử COMMIT lại, hoặc ROLLBACK toàn transaction.

Xem [cheatsheet của bài](/cheatsheet/sqlite-khoa-ngoai-hoan-cho-den-commit/).
