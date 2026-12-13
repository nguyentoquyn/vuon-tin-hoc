---
title: "Thu hồi trang trống bằng VACUUM trong SQLite"
summary: "Phân biệt trang trống có thể tái sử dụng với dung lượng tệp, rồi cân nhắc khi nào nén lại database."
grades: [10]
topic: "Bảo trì tệp SQLite"
keywords: ["lớp 10", "SQLite", "VACUUM", "freelist", "dung lượng tệp"]
---

## Sau bài này

- Giải thích vì sao xóa hàng chưa chắc làm tệp database nhỏ lại ngay.
- Dùng freelist_count để quan sát số trang trống có thể tái sử dụng.
- Nêu điều kiện về transaction, khóa ghi và dung lượng tạm trước khi VACUUM.

## Trang trống vẫn nằm trong tệp

Khi xóa dữ liệu, SQLite thường đánh dấu các trang đã giải phóng để có thể tái sử dụng cho lần ghi sau. Vì thế dung lượng tệp có thể không giảm ngay sau DELETE. PRAGMA freelist_count cho biết số trang chưa dùng trong database. VACUUM dựng lại tệp chính, gom dữ liệu và có thể thu hồi dung lượng trống để làm tệp nhỏ hơn.

VACUUM cần tạo bản sao tạm khi dựng lại; có thể cần dung lượng trống xấp xỉ gấp đôi tệp database hiện tại. Lệnh thất bại nếu chính kết nối còn transaction mở hoặc statement đang hoạt động; nó cũng cần quyền ghi và có thể không chạy được khi kết nối khác giữ khóa cản ghi. VACUUM có thể làm thay đổi rowid của bảng không khai báo INTEGER PRIMARY KEY. Xem [tài liệu VACUUM của SQLite](https://www.sqlite.org/lang_vacuum.html) và [PRAGMA freelist_count](https://www.sqlite.org/pragma.html#pragma_freelist_count).

## Ví dụ: dọn nhật ký cũ theo đợt

Giả sử bảng NhậtKy chứa nhiều bản ghi trước năm 2024, thao tác xóa đã commit, không còn statement đọc mở trên kết nối bảo trì và ổ đĩa còn đủ chỗ tạm:

    DELETE FROM NhatKy WHERE ngay < '2024-01-01';
    PRAGMA freelist_count;
    VACUUM;
    PRAGMA freelist_count;

Các trang giải phóng có thể được dùng lại về sau ngay cả khi chưa VACUUM. Chỉ chạy VACUUM khi ứng dụng thực sự cần giảm kích thước tệp hoặc sắp xếp lại dữ liệu, đồng thời có đủ dung lượng và khoảng thời gian phù hợp cho thao tác bảo trì.

## Luyện tập

1. Sau khi xóa 80 phần trăm hàng, vì sao kích thước tệp có thể gần như chưa đổi dù freelist_count tăng?
2. Ứng dụng đang ở giữa transaction cập nhật. Có nên chạy VACUUM ngay trên kết nối đó không? Giải thích.

### Đáp án gợi ý

1. Các trang trống được đánh dấu để SQLite tái sử dụng nhưng vẫn nằm trong tệp cho đến khi quá trình dựng lại như VACUUM thu hồi chúng.
2. Không. VACUUM thất bại nếu kết nối còn transaction mở; hãy kết thúc transaction, đóng statement đang hoạt động, kiểm tra đủ dung lượng tạm và chọn thời điểm bảo trì.

Xem [cheatsheet của bài](/cheatsheet/sqlite-vacuum-thu-hoi-trang-trong/).
