---
title: "Tìm UCLN của hai lũy thừa trừ một"
summary: "Phép chia Euclid rút UCLN(a^m-1,a^n-1) về UCLN số mũ và cho kết quả a^gcd(m,n)-1."
grades: [11]
topic: "Số học và thuật toán Euclid HSG"
keywords: ["lớp 11", "HSG", "số học", "UCLN"]
---

## Mục tiêu
Chứng minh và áp dụng công thức gcd(a^m-1,a^n-1)=a^gcd(m,n)-1 với cùng cơ số nguyên a>1 và số mũ m,n dương.

## Chứng minh bằng Euclid
Giả sử m>=n. Ta có
a^m-1 = a^(m-n)(a^n-1)+(a^(m-n)-1).
Do đó gcd(a^m-1,a^n-1)=gcd(a^n-1,a^(m-n)-1). Phép biến đổi số mũ đúng với phép Euclid m mod n; lặp lại cho đến khi số mũ còn gcd(m,n)=g và số mũ kia bằng 0. Khi đó gcd(a^g-1,a^0-1)=gcd(a^g-1,0)=a^g-1.
Nếu a=1 thì hai biểu thức đều 0, UCLN(0,0) thường không được định nghĩa; vì vậy điều kiện a>1 được nêu rõ.

## Ví dụ có lời giải
gcd(2^6-1,2^4-1)=gcd(63,15)=3. gcd(6,4)=2 nên công thức cho 2²-1=3. Qua số mũ: (6,4)->(4,2)->(2,0), kết quả cuối là 2²-1.

## Bài tập và lời giải
1. Tính gcd(3^4-1,3^6-1). Lời giải: gcd(4,6)=2, nên kết quả là 3²-1=8.
2. Tính gcd(5²-1,5³-1). Lời giải: gcd(2,3)=1, nên kết quả là 5-1=4.

Xem [cheatsheet](/cheatsheet/hsg11-uoc-chung-cua-luy-thua-tru-mot/).
