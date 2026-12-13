---
title: "Tra nhanh · Tính tổ hợp rất lớn modulo số nguyên tố nhỏ"
summary: "Tách n và k theo cơ số p để nhân các tổ hợp chữ số."
grades: [12]
topic: "Tính tổ hợp rất lớn modulo số nguyên tố nhỏ"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","Lucas theorem","binomial"]
lesson: "icpc-lucas-to-hop-modulo-nguyen-to"
---

## Tra nhanh

- Kiểm tra p là nguyên tố.
- Lấy chữ số bằng chia dư p.
- Có k_i>n_i thì trả 0.
- Nhân các C(n_i,k_i) modulo p.
- Tiền xử lý giai thừa tới p−1.
- Đừng nhầm các chữ số cơ số p.

Ôn [bài học](/bai-hoc/icpc-lucas-to-hop-modulo-nguyen-to/).
