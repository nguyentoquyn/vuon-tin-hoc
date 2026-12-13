---
title: "Tách tổng hệ số theo bậc chẵn lẻ"
summary: "Thế x=1 và x=-1 vào đa thức để giải hệ cho tổng các hệ số bậc chẵn và bậc lẻ."
grades: [11]
topic: "Khai triển và tính chất đa thức HSG"
keywords: ["lớp 11", "HSG", "đa thức", "hệ số"]
---

## Mục tiêu
Tính riêng tổng hệ số có số mũ chẵn và số mũ lẻ mà không cần khai triển toàn bộ đa thức.

## Lập luận
Viết P(x)=Σ a_k x^k. Gọi E=Σ_{k chẵn}a_k và O=Σ_{k lẻ}a_k. Khi x=1, P(1)=E+O; khi x=-1, P(-1)=E-O. Giải hệ:
E=(P(1)+P(-1))/2, O=(P(1)-P(-1))/2.
Hệ số a_k có thể âm; parity áp dụng cho số mũ k, không phải dấu hệ số.

## Ví dụ có lời giải
P(x)=(1+x)^4. P(1)=16, P(-1)=0, nên E=8,O=8. Thật vậy các hệ số 1,4,6,4,1 có tổng bậc chẵn 1+6+1=8 và bậc lẻ 4+4=8.

## Bài tập và lời giải
1. Tổng hệ số bậc chẵn của (1+x)^3 là bao nhiêu? Lời giải: P(1)=8, P(-1)=0 nên E=4.
2. Với P(x)=(1-x)^2, tổng hệ số bậc lẻ bằng bao nhiêu? Lời giải: P(1)=0,P(-1)=4, nên O=(0-4)/2=-2; đó là hệ số của x.

Xem [cheatsheet](/cheatsheet/hsg11-tong-he-so-chan-va-le/).
