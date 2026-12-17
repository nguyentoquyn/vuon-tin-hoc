---
title: "Tìm số mũ của số nguyên tố trong n!"
summary: "Cộng các thương nguyên n/p, n/p²,... để đếm số thừa số p trong n! theo công thức Legendre."
grades: [11]
topic: "Số học và phân tích giai thừa HSG"
keywords: ["lớp 11", "HSG", "số học", "giai thừa"]
---

## Mục tiêu
Tính số mũ v_p(n!) của số nguyên tố p trong n! mà không phân tích từng số từ 1 đến n.

## Công thức và chứng minh
Các bội của p đóng góp ít nhất một thừa số p: có floor(n/p) số. Các bội của p² đóng góp thêm một thừa số nữa: có floor(n/p²) số. Tiếp tục với p³,... nên
v_p(n!)=floor(n/p)+floor(n/p²)+floor(n/p³)+...
Tổng dừng khi lũy thừa vượt n. Công thức đếm cả các bội nhiều cấp; chẳng hạn 12 khi p=2 được tính ở các hạng p và p².

## Ví dụ có lời giải
v_2(10!)=floor(10/2)+floor(10/4)+floor(10/8)=5+2+1=8. Kiểm tra: trong 10!, các số chẵn có 5 thừa số 2 đầu tiên; 4 và 8 thêm một, 8 thêm một lần nữa, tổng 8.

## Bài tập và lời giải
1. Tính v_5(25!). Lời giải: floor(25/5)+floor(25/25)=5+1=6; các lũy thừa cao hơn 25.
2. Số 2 mũ lớn nhất chia hết C(10,3) bằng bao nhiêu? Lời giải: v2(10!)-v2(3!)-v2(7!)=(8)-(1)-(4)=3, nên lũy thừa lớn nhất là 2^3.

Xem [cheatsheet](/cheatsheet/hsg11-so-mu-cua-prime-trong-giai-thua/).
