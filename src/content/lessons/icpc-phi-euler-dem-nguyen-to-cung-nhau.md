---
title: "Hàm phi Euler và các số nguyên tố cùng nhau"
summary: "Đếm các số nguyên tố cùng nhau với n bằng cách loại bội của từng nguyên tố phân biệt."
grades: [12]
topic: "Hàm phi Euler và các số nguyên tố cùng nhau"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","Euler totient","phi"]
---

## Sau bài này

Đếm các số nguyên tố cùng nhau với n bằng cách loại bội của từng nguyên tố phân biệt.

## Ý tưởng và điều kiện áp dụng

φ(n) đếm k trong [1,n] có gcd(k,n)=1. Với mỗi ước nguyên tố phân biệt p, loại bội của p trong tập còn lại, tương ứng nhân kết quả với (p−1)/p. Trong cài đặt số nguyên, dùng result -= result/p sau khi biết p chia n. Nếu phân tích bằng thử ước, mất O(√n) thời gian xấu nhất. Đặt φ(1)=1 theo định nghĩa.

## Ví dụ có lời giải

n=12 có hai ước nguyên tố 2,3. Từ 12, trừ 6 để còn 6, rồi trừ 2 để còn 4. Các số là 1,5,7,11.

## Luyện tập

1. φ(27) là bao nhiêu?
2. Có áp dụng hệ số cho số 2 hai lần khi n=12=2²·3 không?

## Đáp án

1. 18 vì chỉ có ước nguyên tố phân biệt 3, nên 27−9=18.
2. Không. Điều kiện chia hết cho 2 chỉ cần loại một lần.

Xem [phiếu tra nhanh](/cheatsheet/icpc-phi-euler-dem-nguyen-to-cung-nhau/).
