---
title: "Đếm cặp số nguyên tố cùng nhau bằng hàm Möbius"
summary: "Kết hợp số bội của từng ước để chỉ giữ cặp có gcd bằng 1."
grades: [12]
topic: "Đếm cặp số nguyên tố cùng nhau bằng hàm Möbius"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","Möbius inversion","gcd"]
---

## Sau bài này

Kết hợp số bội của từng ước để chỉ giữ cặp có gcd bằng 1.

## Ý tưởng và điều kiện áp dụng

μ(1)=1. Nếu d có bình phương nguyên tố làm ước thì μ(d)=0. Nếu d là tích của k nguyên tố phân biệt thì μ(d)=(−1)^k. Tổng μ(d) trên mọi d chia g bằng 1 khi g=1, bằng 0 nếu g>1 do khai triển tích (1−1). Trong dãy, nếu c[d] phần tử chia hết d, số cặp vị trí i<j có gcd 1 là Σ μ(d)·C(c[d],2). Quét bội đến giá trị lớn nhất M tốn O(M log M).

## Ví dụ có lời giải

Dãy [2,3,4]. Mọi cặp có d=1 góp +3. Hai số 2,4 cùng chia hết 2 góp −1. Các d khác không chia đồng thời hai phần tử, nên còn 2 cặp.

## Luyện tập

1. Dãy [2,4,6] có mấy cặp coprime?
2. μ(12) bằng mấy?

## Đáp án

1. 0. Cả ba cặp cùng chia hết cho 2 nên tổng d=1 bị triệt tiêu.
2. 0 vì 4 chia hết 12.

Xem [phiếu tra nhanh](/cheatsheet/icpc-mobius-dem-cap-nguyen-to-cung-nhau/).
