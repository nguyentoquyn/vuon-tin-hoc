---
title: "Gộp, lấy phần chung và phần riêng của hai kết quả SQL"
summary: "Dùng UNION, INTERSECT và EXCEPT để đối chiếu hai danh sách có cùng cấu trúc."
grades: [10]
topic: "Cơ sở dữ liệu quan hệ"
keywords: ["lớp 10","SQL","UNION","UNION ALL","INTERSECT","EXCEPT"]
---

## Mục tiêu

- Chọn phép hợp, giao hoặc hiệu theo câu hỏi.
- Phân biệt gộp loại trùng với gộp giữ mọi dòng.
- Chuẩn bị hai truy vấn có cùng số cột và ý nghĩa cột tương ứng.

## So sánh toàn bộ dòng kết quả

Các phép tập hợp nối hai kết quả `SELECT` có cùng số cột. Hãy đặt các cột tương ứng đúng vị trí và dùng kiểu dữ liệu phù hợp. SQL so sánh toàn bộ dòng kết quả khi xác định mục trùng. Khi cần đối chiếu mã, chỉ chọn cột mã ở hai vế.

`UNION` gộp và loại dòng trùng. `UNION ALL` giữ từng dòng của cả hai vế. `INTERSECT` giữ những dòng xuất hiện ở cả hai vế. `EXCEPT` giữ các dòng có ở vế trái và vắng ở vế phải. Trong ví dụ SQLite, `INTERSECT` và `EXCEPT` trả về kết quả đã loại trùng.

## Ví dụ đối chiếu hai buổi tập

Buổi sáng có `A01, A02, A04`. Buổi chiều có `A02, A03, A04`. Câu lệnh sau tìm người chỉ có trong danh sách sáng.

```sql
WITH Sang(ma) AS (VALUES ('A01'), ('A02'), ('A04')),
     Chieu(ma) AS (VALUES ('A02'), ('A03'), ('A04'))
SELECT ma FROM Sang
EXCEPT
SELECT ma FROM Chieu;
```

Kết quả gồm A01. Nếu đổi sang `INTERSECT` thì kết quả gồm A02 và A04. Khi cần thứ tự hiển thị cụ thể, thêm `ORDER BY ma` ở cuối câu lệnh.

## Thực hành

1. Hai danh sách trong ví dụ cho mấy dòng với `UNION` và với `UNION ALL`?
2. Toán tử và thứ tự vế nào tìm người chỉ có trong danh sách chiều?
3. Vì sao chọn cả hai cột `ma` và `ten_buoi` có thể làm mất dòng giao của cùng một mã?

### Đáp án gợi ý

1. `UNION` cho 4 dòng mã khác nhau. `UNION ALL` cho 6 dòng.
2. Lấy `SELECT ma FROM Chieu EXCEPT SELECT ma FROM Sang`. Kết quả là A03.
3. Hai hàng cùng mã nhưng khác tên buổi là hai hàng khác nhau khi so toàn bộ cột. Chọn riêng `ma` khi câu hỏi chỉ hỏi mã chung.

Xem [cheatsheet của bài](/cheatsheet/sql-union-intersect-except/).
