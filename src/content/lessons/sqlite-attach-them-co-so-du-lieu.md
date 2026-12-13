---
title: "Truy vấn nhiều tệp SQLite bằng ATTACH DATABASE"
summary: "Gắn một tệp cơ sở dữ liệu vào kết nối hiện tại để truy vấn dữ liệu ở hai schema."
grades: [10]
topic: "Làm việc với nhiều tệp SQLite"
keywords: ["lớp 10", "SQLite", "ATTACH DATABASE", "schema", "nhiều tệp"]
---

## Sau bài này

- Gắn một tệp SQLite vào kết nối bằng bí danh schema.
- Viết tên bảng có tiền tố schema để tránh mơ hồ.
- Nêu giới hạn atomicity khi ghi nhiều tệp trong chế độ WAL.

## Mỗi kết nối có thể mở thêm schema

ATTACH DATABASE đưa một tệp cơ sở dữ liệu khác vào kết nối hiện tại. Tệp được gắn có bí danh, và truy vấn có thể viết bí_danh.tên_bảng để phân biệt với bảng trong main hoặc schema khác. ATTACH không nhập dữ liệu hay gộp hai tệp thành một; nó cho một kết nối làm việc với chúng cùng lúc.

Một giao dịch có thể đọc hoặc ghi nhiều tệp được gắn. Tuy nhiên, commit trên nhiều tệp chỉ có tính atomic chung khi tệp main không phải cơ sở dữ liệu trong bộ nhớ và journal_mode không phải WAL. Nếu dùng WAL, từng tệp vẫn có giao dịch riêng nhưng sự cố máy giữa lúc commit có thể khiến một số tệp đã ghi thay đổi còn tệp khác thì chưa. Xem [tài liệu ATTACH DATABASE](https://www.sqlite.org/lang_attach.html).

## Ví dụ: nối danh sách lớp với tài liệu ở tệp khác

Giả sử kết nối đã mở tệp lop.db, bảng Lop nằm trong main, tệp thu_vien.db tồn tại và có bảng BaiHoc. Gắn tệp thư viện rồi nối dữ liệu qua khóa ma_lop:

    ATTACH DATABASE 'thu_vien.db' AS thu_vien;

    SELECT l.ten_lop, b.tieu_de
    FROM main.Lop AS l
    JOIN thu_vien.BaiHoc AS b ON b.ma_lop = l.ma_lop
    ORDER BY l.ten_lop, b.tieu_de;

    DETACH DATABASE thu_vien;

Tiền tố main và thu_vien nói rõ bảng thuộc tệp nào. Nếu có thao tác ghi nhiều tệp trong cùng transaction, hãy xét journal mode và điều kiện atomicity trước khi dựa vào một commit chung.

## Luyện tập

1. Sau ATTACH DATABASE 'thu_vien.db' AS thu_vien, cách nào chỉ rõ bảng BaiHoc nằm trong tệp vừa gắn?
2. Main và tệp gắn đều được cập nhật trong một transaction ở WAL mode. Có thể mặc định rằng sự cố máy sẽ khôi phục cả hai tệp như một đơn vị atomic không?

### Đáp án gợi ý

1. Dùng thu_vien.BaiHoc.
2. Không. Trong WAL, atomicity chỉ được đảm bảo riêng từng tệp; sau sự cố giữa commit nhiều tệp, một phần tệp có thể đã nhận thay đổi còn tệp khác chưa nhận.

Xem [cheatsheet của bài](/cheatsheet/sqlite-attach-them-co-so-du-lieu/).
