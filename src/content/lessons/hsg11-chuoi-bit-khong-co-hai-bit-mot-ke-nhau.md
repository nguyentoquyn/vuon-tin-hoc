---
title: "Đếm chuỗi nhị phân không có hai bit một liền nhau"
summary: "Đếm xâu bit không có hai bit 1 liền nhau bằng quy hoạch động theo ký tự cuối."
grades: [11]
topic: "Tổ hợp HSG"
keywords: ['lớp 11', 'HSG', 'tổ hợp', 'đếm']
---

## Mục tiêu
Đếm xâu bit không có hai bit 1 liền nhau bằng quy hoạch động theo ký tự cuối.

## Bài toán và giả định
Gọi f[n] là số xâu nhị phân độ dài n không chứa hai bit 1 liên tiếp. Cho phép xâu rỗng nên f[0]=1; với n=1 có 0 và 1, do đó f[1]=2.

## Thiết kế lập luận
Chia theo bit cuối. Nếu xâu kết thúc bằng 0, n−1 bit đầu có f[n−1] cách. Nếu kết thúc bằng 1, bit trước bắt buộc là 0; phần đầu còn n−2 bit có f[n−2] cách. Vậy f[n]=f[n−1]+f[n−2] với n≥2.

## Ví dụ từng bước
f[0]=1, f[1]=2. Khi n=2, f[2]=3: 00,01,10. Tiếp theo f[3]=5 và f[4]=8. Với n=4, các xâu được nhóm theo hậu tố 0 (5 cách) hoặc 10 (3 cách).

## Vì sao đúng
Hai nhóm hậu tố 0 và 10 không giao nhau, và mọi xâu hợp lệ thuộc đúng một nhóm theo bit cuối. Phần tiền tố mỗi nhóm có độ dài đã nêu và vẫn hợp lệ; do đó truy hồi đếm đủ, không trùng.

## Độ phức tạp và biên
Tính mọi f[0..n] trong O(n) thời gian. Có thể giữ hai giá trị liên tiếp để dùng O(1) bộ nhớ; số lượng tăng như Fibonacci nên có thể cần số nguyên lớn hoặc modulo. n=0 phải trả 1 vì có đúng một xâu rỗng. Nếu đề yêu cầu xâu không rỗng thì loại trường hợp này. Không khởi tạo f[0]=0, nếu không truy hồi sẽ sai từ đầu.

## Bài tập
1. Đếm xâu độ dài 5 không có hai bit 1 kề nhau.
2. Trong các xâu độ dài 3, vì sao có đúng 5 xâu hợp lệ?

## Lời giải có giải thích
1. f[5]=f[4]+f[3]=8+5=13 xâu. Có thể kiểm bằng nhóm kết thúc 0 (8) và 10 (5).
2. Liệt kê 000,001,010,100,101. Hoặc dùng f[3]=f[2]+f[1]=3+2=5; nhóm kết thúc 0 có 3 xâu tiền tố, kết thúc 10 có 2.

Xem [cheatsheet](/cheatsheet/hsg11-chuoi-bit-khong-co-hai-bit-mot-ke-nhau/).
