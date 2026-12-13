---
title: "Ghi nhật ký đổi trạng thái bằng trigger SQLite"
summary: "Dùng giá trị trước và sau cập nhật để chỉ ghi sự kiện khi trạng thái thực sự đổi."
grades: [11]
topic: "Tổ chức và tối ưu cơ sở dữ liệu"
keywords: ["lớp 11","SQL","SQLite","trigger","OLD","NEW","nhật ký"]
---

## Mục tiêu

- Đọc điều kiện kích hoạt cho từng hàng cập nhật.
- Truy cập dữ liệu trước và sau bằng `OLD` và `NEW`.
- Dự đoán thay đổi ở cả bảng chính và nhật ký khi quay lui giao dịch.

## Hành động do cơ sở dữ liệu chạy

Trigger có thể tự thêm bản ghi khi dữ liệu thay đổi. Trong SQLite, trigger `AFTER UPDATE OF trang_thai` chạy theo từng hàng khi câu lệnh cập nhật cột đó và thỏa điều kiện `WHEN`. Dùng `OLD.trang_thai` và `NEW.trang_thai` để so sánh. Bảng mẫu bắt buộc cột trạng thái có giá trị, nên phép `<>` đủ để phát hiện đổi.

## Ví dụ lịch sử máy chiếu

```sql
CREATE TABLE MayChieu (ma TEXT NOT NULL PRIMARY KEY, trang_thai TEXT NOT NULL);
CREATE TABLE LichSu (
    id INTEGER PRIMARY KEY, ma TEXT, cu TEXT, moi TEXT
);

CREATE TRIGGER ghi_doi_trang_thai
AFTER UPDATE OF trang_thai ON MayChieu
FOR EACH ROW
WHEN OLD.trang_thai <> NEW.trang_thai
BEGIN
    INSERT INTO LichSu (ma, cu, moi)
    VALUES (NEW.ma, OLD.trang_thai, NEW.trang_thai);
END;

INSERT INTO MayChieu VALUES ('M1', 'Rảnh');
UPDATE MayChieu SET trang_thai = 'Đang dùng' WHERE ma = 'M1';
SELECT ma, cu, moi FROM LichSu ORDER BY id;
```

Nhật ký có một dòng cho M1 từ Rảnh sang Đang dùng. Dòng nhật ký nằm trong cùng giao dịch với thay đổi chính.

## Thực hành

1. Chạy lại đúng lệnh `UPDATE` trong ví dụ. Tổng số dòng nhật ký lúc này là bao nhiêu?
2. Trong một giao dịch mới, cập nhật M1 về Rảnh rồi `ROLLBACK`. Trạng thái M1 và nhật ký cuối cùng ra sao?
3. Nếu bảng chính cho phép `NULL` ở cột trạng thái, có thể dùng phép nào của SQLite để so giá trị cũ và mới, kể cả khi một bên là `NULL`?

### Đáp án gợi ý

1. Vẫn một dòng, vì trạng thái cũ và mới giống nhau trong lần cập nhật thứ hai.
2. M1 trở lại Đang dùng. Nhật ký cũng trở lại một dòng cũ vì sự kiện mới cùng giao dịch đã bị hủy.
3. `OLD.trang_thai IS NOT NEW.trang_thai` phát hiện cả trường hợp một bên là `NULL` và bên kia có giá trị.

Xem [cheatsheet của bài](/cheatsheet/sql-trigger-nhat-ky-thay-doi/).
