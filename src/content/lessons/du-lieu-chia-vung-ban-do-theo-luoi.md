---
title: "Gom điểm trên bản đồ theo lưới bằng chỉ số ô"
summary: "Tính ô chứa điểm trong hệ tọa độ phẳng và so số điểm giữa các ô có diện tích biết trước."
grades: [11]
topic: "Tổng hợp dữ liệu không gian theo vùng"
keywords: ["lớp 11", "dữ liệu không gian", "lưới", "tọa độ", "mật độ"]
---

## Mục tiêu

- Tính cặp chỉ số ô từ tọa độ điểm và cạnh ô đơn vị mét.
- Quy định cách gán điểm nằm trên đường ranh giới.
- Chuyển số sự kiện mỗi ô thành mật độ theo diện tích khi cần so sánh.

## Giải thích

Giả sử tọa độ `(x, y)` đã đổi sang hệ phẳng theo mét, gốc lưới ở `(0, 0)`. Với ô cạnh `L`, chỉ số ô là `(floor(x/L), floor(y/L))`. Mỗi ô chứa điểm trên cạnh trái và cạnh dưới, rồi dừng ngay trước cạnh phải và cạnh trên. Quy ước nửa mở giúp mỗi điểm có đúng một ô.

Một ô cạnh `100 m` có diện tích `10 000 m²`, tức một hecta. Các ô cùng diện tích có thể so bằng số điểm trong trường hợp phạm vi khảo sát tương đương. Nếu một ô bị cắt theo ranh khu khảo sát, tính mật độ theo diện tích đã quan sát của ô.

## Ví dụ

Các điểm kiểm kê gồm `(25, 70)`, `(90, 15)`, `(105, 32)`, `(199, 99)` và `(200, 57)`. Với ô cạnh `100 m`, ô `(0, 0)` có 2 điểm, `(1, 0)` có 2 điểm và `(2, 0)` có 1 điểm. Điểm có `x = 200` vào ô chỉ số `2` theo quy tắc nửa mở.

## Luyện tập

1. Điểm `(320, 100)` thuộc ô nào khi cạnh ô là `100 m`?
2. Ô A quan sát đủ `1 ha` có 4 điểm. Ô B chỉ quan sát `0,5 ha` và cũng có 4 điểm. Mật độ mỗi ô là bao nhiêu?

## Đáp án gợi ý

1. Ô `(3, 1)`. Hoành độ cho chỉ số 3 và tung độ ở ranh trên của ô 0 nên cho chỉ số 1.
2. Ô A có `4 điểm/ha`, ô B có `8 điểm/ha`.

Xem [cheatsheet của bài](/cheatsheet/du-lieu-chia-vung-ban-do-theo-luoi/).
