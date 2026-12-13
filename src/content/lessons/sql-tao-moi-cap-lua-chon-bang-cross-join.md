---
title: "Tạo mọi cặp lựa chọn bằng CROSS JOIN"
summary: "Ghép mỗi hàng của bảng thứ nhất với từng hàng của bảng thứ hai để lập đủ tổ hợp."
grades: [10]
topic: "Tích Descartes của hai bảng SQL"
keywords: ["lớp 10","SQL","CROSS JOIN","tổ hợp","SQLite"]
---

## Mục tiêu

- Dự đoán số hàng từ hai tập lựa chọn trước và sau khi ghép.
- Chọn thứ tự hiển thị rõ ràng cho lưới tổ hợp.

## Giải thích

`CROSS JOIN` ghép mỗi hàng bên trái với mỗi hàng bên phải. Hai bảng có lần lượt `m` và `n` hàng sẽ tạo `m × n` hàng trước khi lọc. Cách này tạo lưới đủ tổ hợp như loại hình và ca trình diễn. Dùng `ORDER BY` để xem lưới theo thứ tự đã chọn. [Tài liệu SQLite về FROM và JOIN](https://www.sqlite.org/lang_select.html#fromclause).

## Ví dụ

~~~sql
WITH buoi(ten) AS (VALUES ('Sáng'), ('Chiều')),
  tram(ma) AS (VALUES ('B1'), ('B2'), ('B3'))
SELECT buoi.ten, tram.ma FROM buoi CROSS JOIN tram
ORDER BY buoi.ten, tram.ma;
~~~

Có 6 hàng. Mỗi buổi có đủ B1, B2 và B3.

## Luyện tập

1. Có 3 loại thiết bị và 4 khu vực. Cần bao nhiêu hàng để biểu diễn mọi cặp?
2. Nếu bảng buổi chưa có hàng nào, phép ghép với ba trạm cho mấy hàng?

### Đáp án gợi ý

1. 12 hàng.
2. 0 hàng vì chưa có một buổi nào để ghép.

Xem [cheatsheet của bài](/cheatsheet/sql-tao-moi-cap-lua-chon-bang-cross-join/).
