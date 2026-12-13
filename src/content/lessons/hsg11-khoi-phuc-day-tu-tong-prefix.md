---
title: "Khôi phục dãy từ các tổng tiền tố"
summary: "Lấy hiệu hai tổng tiền tố liên tiếp để tìm từng phần tử và chứng minh phép khôi phục là duy nhất."
grades: [11]
topic: "Mảng tiền tố và truy vết HSG"
keywords: ["lớp 11", "HSG", "mảng", "tổng tiền tố"]
---

## Mục tiêu
Khôi phục mảng ban đầu từ các tổng tiền tố, kiểm tra tính duy nhất và nhận ra mất thông tin nếu thiếu một số tổng.

## Định nghĩa
Đặt S0=0 và Si=a1+...+ai. Khi đó ai=Si-S(i-1). Nếu biết S1,...,Sn thì S0 đã cố định bằng 0, nên đủ tìm mọi ai. Nếu đầu vào chỉ cho tổng theo khối hoặc bị thiếu chỉ số, không phải lúc nào nghiệm cũng duy nhất.

## Chứng minh
Từ đẳng thức Si=S(i-1)+ai suy ra hiệu. Hai dãy có cùng mọi tiền tố sẽ có cùng hiệu ở mỗi vị trí, do đó giống nhau từng phần tử. Nếu chỉ lưu Si modulo M, hiệu chỉ khôi phục phần dư modulo M; để lấy giá trị nguyên thật cần biết miền giá trị hoặc thêm thông tin.

## Ví dụ có lời giải
Các tổng tiền tố S1=4,S2=1,S3=6,S4=6 cho a1=4, a2=1-4=-3, a3=6-1=5, a4=6-6=0. Cộng kiểm tra lại được 4,1,6,6.

## Bài tập và lời giải
1. S1,S2,S3 lần lượt là 2,7,5. Dãy gốc là gì? Lời giải: (2,5,-2), lấy lần lượt 2-0, 7-2, 5-7.
2. Chỉ biết S2=8 và S4=3 có khôi phục duy nhất bốn phần tử không? Lời giải: không. Ta chỉ biết a1+a2=8 và a3+a4=-5, mỗi phương trình có nhiều cách tách.

Xem [cheatsheet](/cheatsheet/hsg11-khoi-phuc-day-tu-tong-prefix/).
