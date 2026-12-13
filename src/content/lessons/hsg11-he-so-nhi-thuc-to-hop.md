---
title: "Mối liên hệ giữa hệ số nhị thức và số tập con"
summary: "Tính C(n,k) bằng cách chọn k phần tử trong n phần tử phân biệt và đọc cùng hệ số của x^k trong (1+x)^n."
grades: [11]
topic: "Tổ hợp và hệ số nhị thức HSG"
keywords: ["lớp 11", "HSG", "tổ hợp", "nhị thức"]
---

## Mục tiêu
Tính hệ số nhị thức, dùng đối xứng C(n,k)=C(n,n-k), và xử lý đúng các trường hợp k ngoài miền.

## Lập luận
Khai triển (1+x)^n là tích n thừa số. Chọn x ở đúng k thừa số tạo x^k; chọn các thừa số ấy tương đương chọn k phần tử, nên hệ số bằng C(n,k)=n!/(k!(n-k)!). Mỗi tập k phần tử có phần bù gồm n-k phần tử, cho song ánh chứng minh C(n,k)=C(n,n-k). Nếu k<0 hoặc k>n, hệ số được hiểu là 0; ở hai biên k=0,n có đúng một lựa chọn.
Với n lớn, tính qua công thức giai thừa cần chú ý tràn số; trong bài lập trình có thể dùng Pascal hoặc rút gọn từng bước.

## Ví dụ có lời giải
Hệ số x^3 trong (1+x)^5 là C(5,3)=5!/(3!2!)=10. Hệ số x^2 cũng bằng 10 vì chọn hai phần tử tương ứng lấy phần bù ba phần tử.

## Bài tập và lời giải
1. Tính C(7,2). Lời giải: (7*6)/(2*1)=21 cặp; chia cho 2 vì mỗi cặp có hai thứ tự.
2. Hệ số x^8 trong (1+x)^6 là bao nhiêu? Lời giải: 0; sáu thừa số chỉ có thể đóng góp bậc từ 0 đến 6.

Xem [cheatsheet](/cheatsheet/hsg11-he-so-nhi-thuc-to-hop/).
