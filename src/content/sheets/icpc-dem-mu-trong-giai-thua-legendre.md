---
title: "Tra nhanh · Tìm chữ số khác 0 cuối cùng của n giai thừa"
summary: "Tách thừa số 5 rồi dùng phép chia modulo 5 và tính chẵn để lấy chữ số cuối."
grades: [12]
topic: "Tìm chữ số khác 0 cuối cùng của n giai thừa"
keywords: ["lớp 12","HSG Tin học","ICPC","chữ số cuối","giai thừa","số học modulo"]
lesson: "icpc-dem-mu-trong-giai-thua-legendre"
---

## Tra nhanh

- Tính e là số mũ 5 trong n!.
- Dùng U(0)=1.
- Với n=5q+r, nhân (−1)^q·r!·U(q).
- Nhân 3^e mod 5 để chia 2^e.
- Với n≥2 chọn chữ số chẵn cùng dư.
- n=0 và n=1 luôn trả 1.

Ôn [bài học](/bai-hoc/icpc-dem-mu-trong-giai-thua-legendre/).
