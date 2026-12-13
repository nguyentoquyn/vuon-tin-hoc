---
title: "Tính bước cách nhau giữa các số chấm động kề nhau"
summary: "Dùng độ chính xác phần định trị và số mũ để tính bước biểu diễn theo từng miền."
grades: [12]
topic: "Độ phân giải của biểu diễn chấm động"
keywords: ["lớp 12", "ULP", "số chấm động", "phần định trị", "số mũ"]
---

## Mục tiêu

- Đọc phần định trị nhị phân có đúng số bit có nghĩa được cho.
- Tính bước biểu diễn theo số mũ của một giá trị chuẩn hóa.
- Dự đoán khi nào bước tăng gấp đôi ở ranh giới lũy thừa của 2.

## Giải thích

Xét số dương chuẩn hóa có `p` bit có nghĩa, tính cả bit `1` đầu. Các giá trị từ `2**e` đến trước `2**(e+1)` có bước cố định `2**(e - p + 1)`. Thay bit thấp nhất của phần định trị làm đổi phần định trị `2**(1-p)`, rồi phép nhân với `2**e` cho công thức trên.

Trong bài này, ta gọi bước lên số lớn hơn kề ngay là ULP của giá trị đang xét. Ở một lũy thừa của 2, bước sang phải có thể lớn gấp đôi bước từ số kề bên trái. Bài tập dùng các miền chuẩn hóa, còn số dưới chuẩn có quy luật bước riêng.

## Ví dụ

Với `p = 4`, miền `[8, 16)` có `e = 3`, bước `2**(3 − 4 + 1) = 1`. Các giá trị là 8, 9, 10, 11, 12, 13, 14, 15. Sang 16, `e = 4`, bước mới bằng 2. Vì vậy ngay sát 16 có 15 ở bên trái và 18 ở bên phải.

## Luyện tập

1. Vẫn với `p = 4`, bước ở miền `[4, 8)` bằng bao nhiêu?
2. Giá trị dương chuẩn hóa nào đứng ngay sau 24 với cùng mô hình?

## Đáp án gợi ý

1. `2**(2 − 4 + 1) = 0,5`.
2. `26` vì 24 nằm trong `[16, 32)` có bước 2.

Xem [cheatsheet của bài](/cheatsheet/so-cham-dong-khoang-cach-giua-hai-gia-tri-ulp/).
