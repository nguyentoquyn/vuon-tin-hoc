---
title: "Khai triển nhị thức bằng hệ số tổ hợp"
summary: "Dùng định lý Newton để tính hệ số của (a+b)^n và suy ra các tổng hệ số bằng cách chọn giá trị biến phù hợp."
grades: [11]
topic: "Đại số tổ hợp HSG"
keywords: ["lớp 11", "HSG", "đại số", "nhị thức"]
---

## Mục tiêu
Viết và dùng khai triển nhị thức Newton, tính một hệ số cụ thể và kiểm tra khai triển bằng cách thế giá trị đặc biệt.

## Công thức
Với n nguyên không âm, (a+b)^n=Σ(k=0..n) C(n,k)a^(n-k)b^k. Chọn hạng tử a ở n-k thừa số trong tích n bản sao của (a+b), hạng tử b ở k thừa số; có C(n,k) cách nên hệ số là tổ hợp. Tính đối xứng của hệ số cho C(n,k)=C(n,n-k).

## Ví dụ có lời giải
(x+2)^4 = x^4+8x^3+24x^2+32x+16. Hệ số x^2 là C(4,2)*2^2=6*4=24. Thế x=1, tổng hệ số phải bằng (1+2)^4=81; cộng 1+8+24+32+16=81 kiểm tra đúng.

## Bài tập và lời giải
1. Tìm hệ số x^3 trong (x+3)^5. Lời giải: chọn ba x và hai số 3, được C(5,3)*3^2=10*9=90.
2. Tổng các hệ số của (x+1)^7 bằng bao nhiêu? Lời giải: thế x=1, được 2^7=128; phép thế gom mọi hạng tử thành tổng hệ số.

Xem [cheatsheet](/cheatsheet/hsg11-nhi-thuc-newton/).
