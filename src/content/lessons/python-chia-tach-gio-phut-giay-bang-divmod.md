---
title: "Python – Tách tổng số giây thành giờ, phút và giây"
summary: "Dùng thương và số dư qua hai lần gọi divmod để đổi thời lượng về ba thành phần."
grades: [9]
topic: "Tách thời lượng bằng thương và số dư"
keywords: ["lớp 9","Python","divmod","thời lượng","thương và dư"]
---

## Mục tiêu

- Tách thời lượng nguyên không âm bằng hai bước chia có dư.
- Kiểm tra phép đổi ngược từ giờ, phút và giây về tổng giây.

## Giải thích

Với số nguyên không âm `n` và số chia nguyên dương `d`, `divmod(n, d)` trả `(n // d, n % d)`. Một giờ ứng với 3.600 giây. Tách `gio, con_lai = divmod(tong_giay, 3600)`, rồi tách `phut, giay = divmod(con_lai, 60)`. Phút và giây đều nằm từ 0 đến 59. Số giờ có thể lớn hơn 23 vì đây là thời lượng.

Kiểm tra bằng đẳng thức `tong_giay == 3600 * gio + 60 * phut + giay`. Dùng cùng đơn vị cho cả hai vế.

## Ví dụ

Một lượt thu thập dữ liệu dài 7.425 giây. `divmod(7425, 3600)` cho `(2, 225)`. Tiếp theo, `divmod(225, 60)` cho `(3, 45)`. Kết quả là 2 giờ 3 phút 45 giây.

## Luyện tập

1. Đổi 3.659 giây thành giờ, phút và giây.
2. Một báo cáo hiển thị 0 giờ 92 phút 7 giây. Hãy chuẩn hóa cách hiển thị và tính tổng giây.

### Đáp án gợi ý

1. 1 giờ 0 phút 59 giây.
2. 92 phút bằng 1 giờ 32 phút. Kết quả là 1 giờ 32 phút 7 giây, tức 5.527 giây.

Xem [cheatsheet của bài](/cheatsheet/python-chia-tach-gio-phut-giay-bang-divmod/).
