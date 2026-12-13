---
title: "Tìm cặp cùng nhóm bằng cách tự nối một bảng"
summary: "Dùng hai bí danh cho cùng bảng và điều kiện thứ tự để mỗi cặp chỉ xuất hiện một lần."
grades: [10]
topic: "Tìm cặp trong một bảng bằng tự nối"
keywords: ["lớp 10","SQL","self join","bí danh","cặp bản ghi"]
---

## Mục tiêu

- Đọc vai trò của mỗi bí danh khi tự nối một bảng.
- Viết điều kiện để bỏ cặp trùng và cặp ghép với chính nó.

## Giải thích

Tự nối cho cùng một bảng hai bí danh để truy vấn đọc nó theo hai vai trò. Muốn lấy cặp cùng nhóm, nối theo khóa nhóm. Nếu mỗi hàng có mã duy nhất và chỉ cần thấy mỗi cặp một lần, thêm điều kiện `a.ma < b.ma`. Điều kiện này giữ một thứ tự của cặp và tự loại hai mã bằng nhau.

## Ví dụ

~~~sql
WITH tram(ma, nhom) AS (VALUES ('A', 1), ('B', 1), ('C', 1), ('D', 2))
SELECT a.ma AS tram_1, b.ma AS tram_2
FROM tram AS a JOIN tram AS b
ON a.nhom = b.nhom AND a.ma < b.ma
ORDER BY a.ma, b.ma;
~~~

Truy vấn trả A–B, A–C và B–C.

## Luyện tập

1. Nếu D chuyển vào nhóm 1 thì có bao nhiêu cặp?
2. Nếu giữ điều kiện cùng nhóm mà bỏ `a.ma < b.ma`, cặp A–B thể hiện theo mấy thứ tự?

### Đáp án gợi ý

1. 6 cặp trong nhóm bốn trạm.
2. Hai thứ tự A–B và B–A. Kết quả còn có các hàng tự ghép như A–A.

Xem [cheatsheet của bài](/cheatsheet/sql-tim-cap-cung-nhom-bang-tu-noi/).
