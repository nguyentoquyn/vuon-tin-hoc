---
title: "Tra nhanh · Tính φ(n) từ thừa số nguyên tố"
summary: "Đếm các số nguyên tố cùng nhau với n bằng cách loại bội của từng nguyên tố phân biệt."
grades: [12]
topic: "Tính φ(n) từ thừa số nguyên tố"
keywords: ["lớp 12","HSG Tin học","ICPC","Số học thuật toán","Euler totient","phi"]
lesson: "icpc-phi-euler-dem-nguyen-to-cung-nhau"
---

## Tra nhanh

- Đếm k từ 1 đến n.
- Giữ từng nguyên tố phân biệt một lần.
- Khởi tạo kết quả n.
- Cập nhật result−=result/p.
- φ(1)=1.
- Thử ước mất O(√n) ở trường hợp xấu.

Ôn [bài học](/bai-hoc/icpc-phi-euler-dem-nguyen-to-cung-nhau/).
