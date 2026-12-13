---
title: "Dựng k số dương phân biệt có tổng S"
summary: "Tổng nhỏ nhất là k(k+1)/2; đặt phần dư vào số cuối để nhận k số dương phân biệt."
grades: [11]
topic: "Kiến tạo số nguyên HSG"
keywords: ["lớp 11", "HSG", "kiến tạo", "số nguyên"]
---

## Mục tiêu
Dựng một bộ k số nguyên dương phân biệt có tổng S khi không có cận trên từng số.

## Điều kiện và cách dựng
Sắp các số tăng dần. Tổng nhỏ nhất của k số dương phân biệt là 1+2+...+k=k(k+1)/2; nếu S nhỏ hơn thì vô nghiệm. Nếu S đủ lớn, đặt R=S-k(k+1)/2 và chọn 1,2,...,k-1,k+R. Số cuối lớn hơn k-1 nên các số vẫn dương và phân biệt; tổng bằng S. Vì không có cận trên, không tồn tại điều kiện trên nào khác.

## Ví dụ có lời giải
k=4,S=14. Tổng nền 1+2+3+4=10, dư R=4; dựng 1,2,3,8, tổng 14 và các số khác nhau.

## Bài tập và lời giải
1. Dựng ba số dương phân biệt có tổng 10. Lời giải: nền 1+2+3=6, dư 4; chọn 1,2,7.
2. Có thể chọn năm số dương phân biệt tổng 10 không? Lời giải: không; tổng nhỏ nhất là 1+2+3+4+5=15.

Xem [cheatsheet](/cheatsheet/hsg11-xay-dung-k-so-phan-biet-co-tong-s/).
