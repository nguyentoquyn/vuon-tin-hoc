---
title: "Tính trung bình có trọng số từ bảng SQL"
summary: "Dùng tích giá trị và trọng số ở tử số rồi chia cho tổng trọng số hợp lệ."
grades: [10]
topic: "Tổng có trọng số trong truy vấn SQLite"
keywords: ["lớp 10","SQL","SUM","trung bình có trọng số","SQLite"]
---

## Mục tiêu

- Viết công thức chia tổng có trọng số cho tổng trọng số.
- Xử lý trường hợp tổng trọng số bằng 0.

## Giải thích

Khi một hàng đại diện cho nhiều đơn vị, trung bình theo đơn vị cần nhân giá trị từng hàng với số đơn vị tương ứng. Cộng các tích rồi chia cho số đơn vị. Trong SQLite, nhân thêm `1.0` để phép chia dùng số thực. `NULLIF(SUM(so_luong), 0)` cho mẫu số `NULL` khi số đơn vị bằng 0, đánh dấu kết quả chưa xác định. Ví dụ dùng dữ liệu có số lượng không âm và đủ giá trị.

## Ví dụ

~~~sql
WITH lo(so_luong, phut) AS (VALUES (2, 5), (8, 10))
SELECT 1.0 * SUM(so_luong * phut)
       / NULLIF(SUM(so_luong), 0) AS phut_moi_muc
FROM lo;
~~~

Tổng số phút là 90 cho 10 đơn vị, nên kết quả là 9 phút mỗi đơn vị.

## Luyện tập

1. Hai hàng là `(1, 4)` và `(3, 8)`. Trung bình có trọng số là bao nhiêu?
2. Kết quả nên có ý nghĩa gì nếu mọi hàng đều có số lượng 0?

### Đáp án gợi ý

1. `(1 × 4 + 3 × 8) / 4 = 7` phút.
2. Chưa xác định vì chưa có đơn vị nào để tính trung bình. Biểu thức cho `NULL`.

Xem [cheatsheet của bài](/cheatsheet/sql-tinh-trung-binh-co-trong-so-tu-bang/).
