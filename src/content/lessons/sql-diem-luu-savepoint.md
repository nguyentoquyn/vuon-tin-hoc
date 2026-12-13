---
title: "Quay lại một bước trong giao dịch bằng SAVEPOINT"
summary: "Đặt điểm lưu để hủy một nhóm thao tác và tiếp tục phần giao dịch còn lại trong SQLite."
grades: [11]
topic: "Giao dịch cơ sở dữ liệu"
keywords: ["lớp 11","SQL","SQLite","SAVEPOINT","ROLLBACK TO","RELEASE"]
---

## Mục tiêu

- Đặt tên một điểm lưu ở giữa giao dịch.
- Dự đoán thay đổi nào còn lại sau `ROLLBACK TO`.
- Giải thích vai trò của `RELEASE` và `COMMIT` trong một giao dịch có `BEGIN`.

## Mốc giữa các thao tác

`SAVEPOINT ten` đánh dấu một vị trí có thể quay lại. `ROLLBACK TO ten` hủy thay đổi sau mốc và giữ giao dịch đang mở để tiếp tục. Trong SQLite, mốc được chỉ định vẫn còn sau thao tác này. `RELEASE ten` bỏ mốc đó. Khi mốc nằm trong giao dịch mở bằng `BEGIN`, `RELEASE` chưa xác nhận giao dịch ngoài. [Tài liệu SQLite về SAVEPOINT](https://www.sqlite.org/lang_savepoint.html)

## Ví dụ giữ phần chính và bỏ phương án tạm

Nhóm lập danh sách gồm giấy. Họ thử thêm bìa màu, rồi đổi sang bút.

```sql
CREATE TABLE VatTu (ten TEXT NOT NULL);
BEGIN;
INSERT INTO VatTu VALUES ('Giấy');
SAVEPOINT phuong_an;
INSERT INTO VatTu VALUES ('Bìa màu');
ROLLBACK TO phuong_an;
RELEASE phuong_an;
INSERT INTO VatTu VALUES ('Bút');
COMMIT;
SELECT ten FROM VatTu ORDER BY ten;
```

Bản ghi bìa màu bị hủy, còn giấy và bút được giữ khi giao dịch xác nhận.

## Thực hành

1. Nếu dùng `ROLLBACK TO phuong_an` lần nữa ngay trước `RELEASE`, những hàng nào đang có trong giao dịch?
2. Nếu dùng `ROLLBACK` ngay sau lệnh thêm bút thay cho `COMMIT`, bảng còn hàng nào sau giao dịch?
3. Muốn giấy cũng bị hủy khi quay về mốc, đặt điểm lưu ở đâu?

### Đáp án gợi ý

1. Chỉ còn giấy. Trong SQLite, điểm lưu vẫn tồn tại sau lần `ROLLBACK TO` đầu tiên.
2. Bảng được tạo trước giao dịch nên vẫn tồn tại, còn ba lệnh thêm hàng trong giao dịch đều bị hủy hoặc đã bị quay lui. Bảng rỗng.
3. Đặt `SAVEPOINT phuong_an` sau `BEGIN` và trước lệnh thêm giấy.

Xem [cheatsheet của bài](/cheatsheet/sql-diem-luu-savepoint/).
