---
title: "Tính xác suất đúng k lần thành công"
summary: "Nếu n phép thử độc lập có cùng xác suất thành công p, số lần thành công theo phân phối nhị thức."
grades: [11]
topic: "Xác suất và hệ số nhị thức HSG"
keywords: ["lớp 11", "HSG", "xác suất", "nhị thức"]
---

## Mục tiêu
Dùng công thức nhị thức khi số thử cố định, độc lập và có cùng xác suất thành công.

## Công thức
Với X là số lần thành công trong n phép thử Bernoulli độc lập, mỗi lần thành công xác suất p, ta có
P(X=k)=C(n,k)p^k(1-p)^(n-k).
Chọn k vị trí thành công có C(n,k) cách; xác suất của mỗi mẫu cụ thể là p^k(1-p)^(n-k). Cộng các mẫu rời nhau cho công thức. Nếu xác suất mỗi lần khác nhau hoặc kết quả phụ thuộc nhau, không dùng trực tiếp dạng này.

## Ví dụ có lời giải
Tung đồng xu cân bằng 5 lần, xác suất đúng 2 mặt ngửa là C(5,2)(1/2)^2(1/2)^3=10/32=5/16. Có 10 chuỗi vị trí ngửa, mỗi chuỗi xác suất 1/32.

## Bài tập và lời giải
1. Một cầu thủ ném phạt thành công xác suất 0,8 mỗi lần độc lập; trong 3 lần, xác suất đúng 2 lần vào rổ? Lời giải: C(3,2)*0,8²*0,2=3*0,64*0,2=0,384.
2. Trong 4 lần thử, xác suất ít nhất một thành công là gì khi p=1/3? Lời giải: lấy phần bù không thành công lần nào: 1-(2/3)^4=65/81.

Xem [cheatsheet](/cheatsheet/hsg11-xac-suat-phan-phoi-nhi-thuc/).
