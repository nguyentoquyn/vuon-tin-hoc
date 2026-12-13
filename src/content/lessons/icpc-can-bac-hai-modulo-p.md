---
title: "Tìm căn modulo khi p đồng dư 3 modulo 4"
summary: "Dùng một lũy thừa đặc biệt để lấy nghiệm bình phương rồi xác minh."
grades: [12]
topic: "Tìm căn modulo khi p đồng dư 3 modulo 4"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","modular square root","Fermat"]
---

## Sau bài này

Dùng một lũy thừa đặc biệt để lấy nghiệm bình phương rồi xác minh.

## Ý tưởng và điều kiện áp dụng

Với p nguyên tố lẻ và p≡3 mod 4, đặt x=a^((p+1)/4) mod p. Nếu a là thặng dư bậc hai khác 0 thì a^((p−1)/2)=1 theo tiêu chuẩn Euler, nên x²=a^(1+(p−1)/2) ≡ a. Nếu x² không khớp a, không có nghiệm. Mọi nghiệm khi a≠0 là x và p−x, vì (y−x)(y+x)=0 trong trường modulo p.

## Ví dụ có lời giải

p=7,a=2. x=2² mod 7=4. 4²≡2 và nghiệm kia là 3.

## Luyện tập

1. Với p=7,a=3, kết quả ra sao?
2. Nếu a=0 thì nghiệm là gì?

## Đáp án

1. x=3² mod 7=2, nhưng 2²≡4 khác 3 nên không có nghiệm.
2. Chỉ có x=0 modulo p.

Xem [phiếu tra nhanh](/cheatsheet/icpc-can-bac-hai-modulo-p/).
