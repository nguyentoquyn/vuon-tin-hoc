---
title: "Tách một ước hợp số bằng Pollard rho"
summary: "Phát hiện hai giá trị trùng modulo một thừa số chưa biết bằng gcd."
grades: [12]
topic: "Tách một ước hợp số bằng Pollard rho"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","Pollard rho","phân tích thừa số"]
---

## Sau bài này

Phát hiện hai giá trị trùng modulo một thừa số chưa biết bằng gcd.

## Ý tưởng và điều kiện áp dụng

Với hợp số lẻ n, sinh dãy x↦x²+c mod n. Nếu hai phần tử bằng nhau modulo một ước p của n, gcd của hiệu và n chia hết p. Dùng một con trỏ đi một bước và một con đi hai bước. gcd=1 thì tiếp tục, 1<g<n thì tách được ước, g=n thì đổi hạt hoặc c rồi thử lại. Đây là phương pháp ngẫu nhiên, thường hiệu quả theo kích thước thừa số nhỏ nhất, cần phép nhân modulo an toàn.

## Ví dụ có lời giải

n=91, f(x)=x²+1 mod 91, khởi tạo x=y=2. Sau một lượt x=5, y=f(5)=26. gcd(21,91)=7. Vậy có ước 7 và phần bù 13.

## Luyện tập

1. Nếu gcd trả về n có thể coi là đã phân tích xong không?
2. Hợp số chẵn nên xử lý ra sao trước khi chạy?

## Đáp án

1. Không. Chưa thu được ước thực sự, nên đổi tham số thử lại.
2. Tách ước 2, có thể lặp cho tới khi phần còn lại lẻ.

Xem [phiếu tra nhanh](/cheatsheet/icpc-pollard-rho-tim-uoc/).
