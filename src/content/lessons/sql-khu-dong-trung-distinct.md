---
title: "Lấy các giá trị và tổ hợp phân biệt bằng SQL DISTINCT"
summary: "Xác định dòng trùng dựa trên toàn bộ các cột được chọn để tạo danh sách tra cứu."
grades: [9]
topic: "Khử dòng trùng trong kết quả SQL"
keywords: ["lớp 9", "SQL", "DISTINCT", "tổ hợp cột", "kết quả truy vấn"]
---

## Mục tiêu

- Nhận biết dòng trùng dựa trên các cột trong SELECT.
- Dự đoán tác động khi đưa thêm cột vào SELECT DISTINCT.
- Dùng ORDER BY khi cần kết quả có thứ tự hiển thị rõ ràng.

## Giải thích

`SELECT DISTINCT` giữ một dòng cho mỗi bộ giá trị khác nhau trong phần kết quả. Khi chỉ chọn `loai`, mỗi loại xuất hiện một lần. Khi chọn `loai, mau`, mỗi tổ hợp loại và màu xuất hiện một lần.

Kết quả truy vấn chỉ thay đổi cách đọc bảng. Các dòng gốc được giữ và vẫn xuất hiện trong những truy vấn khác. Thêm `ORDER BY` nếu thứ tự trong kết quả cần xác định.

## Ví dụ

Sổ vật tư có bốn dòng sau.

| Loại | Màu |
| --- | --- |
| bìa | đỏ |
| bìa | đỏ |
| bìa | tím |
| giấy | tím |

```sql
CREATE TABLE vat_tu(loai TEXT, mau TEXT);
INSERT INTO vat_tu VALUES ('bìa','đỏ'), ('bìa','đỏ'), ('bìa','tím'), ('giấy','tím');

SELECT DISTINCT loai, mau
FROM vat_tu
ORDER BY loai, mau;
```

Truy vấn giữ ba tổ hợp phân biệt là `(bìa, đỏ)`, `(bìa, tím)` và `(giấy, tím)`. Hai dòng có cùng loại `bìa` và cùng màu `đỏ` gộp thành một dòng kết quả.

## Luyện tập

1. Với sổ vật tư trên, `SELECT DISTINCT mau FROM vat_tu` cho các giá trị nào?
2. Thêm dòng `(giấy, đỏ)`. `SELECT DISTINCT loai, mau` có bao nhiêu dòng?

## Đáp án gợi ý

1. Có hai giá trị là `đỏ` và `tím`. Thứ tự không được xác định nếu thiếu `ORDER BY`.
2. Có bốn dòng vì tổ hợp `(giấy, đỏ)` mới xuất hiện.

Xem [cheatsheet của bài](/cheatsheet/sql-khu-dong-trung-distinct/).
