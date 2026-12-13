---
title: "Tính tổng ước dương bằng tích cấp số nhân"
summary: "Phân tích n thành lũy thừa nguyên tố rồi nhân các tổng 1+p+...+p^e để tính tổng ước."
grades: [11]
topic: "Số học và cấp số nhân HSG"
keywords: ["lớp 11", "HSG", "số học", "ước số"]
---

## Mục tiêu
Tính tổng các ước dương của n từ phân tích nguyên tố, giải thích phép tách tích và tránh bỏ mất ước lặp tổ hợp giữa các thừa số.

## Công thức
Nếu n=∏p_i^e_i, mỗi ước dương chọn số mũ f_i từ 0 đến e_i. Tổng các ước là
σ(n)=∏(1+p_i+...+p_i^e_i)=∏(p_i^(e_i+1)-1)/(p_i-1).
Tích phân phối tạo đúng mọi lựa chọn mũ một lần. Công thức áp dụng với n nguyên dương; σ(1)=1 vì ước duy nhất của 1 là 1.

## Ví dụ có lời giải
n=12=2²*3. Các ước là 1,2,3,4,6,12; tổng 28. Công thức cho (1+2+4)(1+3)=7*4=28. Mỗi tích chọn một lũy thừa của 2 và một lũy thừa của 3.

## Bài tập và lời giải
1. Tính tổng ước của 18=2*3². Lời giải: (1+2)(1+3+9)=3*13=39.
2. Tổng ước của một số nguyên tố p là bao nhiêu? Lời giải: p có hai ước 1,p nên σ(p)=1+p; công thức có một thừa số với số mũ 1.

Xem [cheatsheet](/cheatsheet/hsg11-tong-uoc-tu-phan-tich-prime/).
