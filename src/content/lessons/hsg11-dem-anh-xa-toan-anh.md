---
title: "Đếm mọi ánh xạ giữa hai tập hữu hạn"
summary: "Đếm mọi hàm từ tập n phần tử sang tập m phần tử bằng lựa chọn độc lập."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'ánh xạ', 'quy tắc nhân']
---

## Mục tiêu
Đếm mọi hàm từ tập n phần tử sang tập m phần tử bằng lựa chọn độc lập.

## Bài toán và giả định
Một hàm f:A→B gán mỗi phần tử của A đúng một ảnh trong B. Nếu |A|=n và |B|=m, chưa yêu cầu đơn ánh hay toàn ánh, mỗi phần tử nguồn có m lựa chọn độc lập.

## Thiết kế lập luận
Chọn ảnh cho từng phần tử của A theo thứ tự: m lựa chọn ở mỗi trong n bước, nên có m^n hàm. Với n=0, có đúng một hàm rỗng tới mọi B; nếu m=0 và n>0 thì không có hàm.

## Ví dụ từng bước
Từ A={a,b,c} sang B={0,1}, mỗi nguồn chọn 0 hoặc 1. Có 2·2·2=8 hàm; chẳng hạn (0,0,0) và (0,1,0) là hai hàm khác nhau.

## Vì sao đúng
Mọi hàm xác định duy nhất bởi bộ n ảnh (f(a1),…,f(an)); mỗi bộ thuộc B^n tạo đúng một hàm. Đây là song ánh giữa tập hàm và các bộ độ dài n, có m^n phần tử.

## Độ phức tạp và biên
Tính m^n bằng lũy thừa nhị phân trong O(log n) phép nhân; nếu cần số chính xác lớn, độ dài kết quả tăng theo n log m. Không nhầm số mọi hàm m^n với số đơn ánh hay toàn ánh. Quy ước 0^0 trong bài đếm là 1 vì có một hàm rỗng từ tập rỗng tới tập rỗng.

## Bài tập
1. Có bao nhiêu hàm từ tập 2 phần tử sang tập 3 phần tử?
2. Có bao nhiêu hàm từ tập rỗng sang tập có 5 phần tử? Còn từ tập 1 phần tử sang tập rỗng?

## Lời giải có giải thích
1. Có 3²=9 hàm vì mỗi phần tử nguồn có 3 ảnh độc lập.
2. Trường hợp đầu có 5⁰=1 hàm rỗng. Trường hợp sau không có hàm, vì phần tử nguồn không thể được gán một ảnh trong tập đích rỗng.

Xem [cheatsheet](/cheatsheet/hsg11-dem-anh-xa-toan-anh/).
