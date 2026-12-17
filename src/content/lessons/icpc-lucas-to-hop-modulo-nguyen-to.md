---
title: "Định lý Lucas – Tính tổ hợp lớn theo modulo nguyên tố"
summary: "Tách n và k theo cơ số p để nhân các tổ hợp chữ số."
grades: [12]
topic: "Định lý Lucas – Tính tổ hợp lớn theo modulo nguyên tố"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","Lucas theorem","binomial"]
---

## Sau bài này

Tách n và k theo cơ số p để nhân các tổ hợp chữ số.

## Ý tưởng và điều kiện áp dụng

Với p nguyên tố và biểu diễn n,k ở cơ số p, định lý Lucas cho C(n,k) ≡ Π C(n_i,k_i) mod p. Nếu có chữ số k_i>n_i, tích bằng 0. Khi p nhỏ, chuẩn bị giai thừa và nghịch đảo giai thừa từ 0 đến p−1 để hỏi mỗi tổ hợp chữ số O(1). Một truy vấn đi O(log_p(n+1)) chữ số.

## Ví dụ có lời giải

n=8=(22)₃, k=4=(11)₃, nên C(8,4) ≡ C(2,1)C(2,1)=4 ≡1 mod 3. Kiểm tra trực tiếp, C(8,4)=70 cũng chia 3 dư 1.

## Luyện tập

1. C(10,3) mod 2 là gì?
2. Có áp dụng nguyên công thức cho p=6 được không?

## Đáp án

1. 0. 10=(1010)₂, 3=(0011)₂, chữ số thấp nhất của k lớn hơn chữ số tương ứng của n.
2. Không. Công thức này yêu cầu p nguyên tố.

Xem [phiếu tra nhanh](/cheatsheet/icpc-lucas-to-hop-modulo-nguyen-to/).
