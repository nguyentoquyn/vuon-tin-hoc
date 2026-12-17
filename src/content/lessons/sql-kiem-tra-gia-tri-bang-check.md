---
title: "Đặt ràng buộc CHECK cho dữ liệu trong bảng SQL"
summary: "Viết điều kiện được kiểm tra khi thêm hoặc sửa dòng và phối hợp với NOT NULL khi giá trị bắt buộc."
grades: [10]
topic: "Ràng buộc miền giá trị trong SQL"
keywords: ["lớp 10", "SQL", "CHECK", "NOT NULL", "SQLite"]
---

## Mục tiêu

- Viết một điều kiện miền hợp lệ bằng `CHECK`.
- Giải thích cách cơ sở dữ liệu phản ứng với dòng không thỏa điều kiện.
- Kết hợp `CHECK` và `NOT NULL` khi yêu cầu cột có giá trị.

## Giải thích

Ràng buộc `CHECK` đặt một quy tắc ngay ở bảng. Khi thêm hoặc cập nhật dòng, cơ sở dữ liệu đánh giá biểu thức. Trong SQLite, biểu thức cho 0 sẽ làm thao tác vi phạm ràng buộc. Biểu thức cho `NULL` không bị loại chỉ bởi `CHECK`, nên dùng thêm `NOT NULL` nếu cột phải có giá trị.

Điều kiện có thể so một cột với các mốc hoặc so các cột trong cùng dòng. Đặt điều kiện ở bảng giúp nhiều chương trình lưu dữ liệu cùng tuân một quy tắc.

## Ví dụ

Bảng lịch sử dụng phòng mô phỏng yêu cầu mỗi lượt từ 5 đến 45 phút.

```sql
CREATE TABLE su_dung_phong (
  ma INTEGER PRIMARY KEY,
  so_phut INTEGER NOT NULL CHECK (so_phut BETWEEN 5 AND 45)
);

INSERT INTO su_dung_phong (ma, so_phut) VALUES (1, 30);
SELECT * FROM su_dung_phong;
```

Dòng `(1, 30)` được lưu. Thử thêm `(2, 60)` sẽ bị ràng buộc `CHECK` ngăn. Thử thêm `(3, NULL)` sẽ vi phạm `NOT NULL`.

## Luyện tập

1. Dòng thời lượng 5 và dòng thời lượng 45 có hợp lệ không?
2. Viết biểu thức `CHECK` cho bảng có `gio_mo` và `gio_dong` với yêu cầu giờ đóng phải lớn hơn giờ mở.

## Đáp án gợi ý

1. Cả hai hợp lệ vì `BETWEEN 5 AND 45` gồm cả hai mốc.
2. `CHECK (gio_dong > gio_mo)`. Có thể đặt `NOT NULL` cho hai cột nếu chúng cũng bắt buộc.

Xem [cheatsheet của bài](/cheatsheet/sql-kiem-tra-gia-tri-bang-check/).
