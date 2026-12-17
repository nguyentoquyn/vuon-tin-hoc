---
title: "Tra nhanh – Đếm chuỗi con phân biệt bằng mảng LCP và thuật toán Kasai"
summary: "Trừ phần tiền tố đã gặp khi duyệt các hậu tố theo thứ tự từ điển."
grades: [12]
topic: "Đếm chuỗi con phân biệt bằng mảng LCP và thuật toán Kasai"
keywords: ["lớp 12","HSG Tin học","ICPC","Chuỗi nâng cao","Kasai","suffix array","LCP"]
lesson: "icpc-lcp-kasai-dem-chuoi-con"
---

## Tra nhanh

- Xây suffix array theo từ điển.
- Lưu hạng theo chỉ số bắt đầu.
- So với hậu tố đứng trước.
- Giảm h nhiều nhất một đơn vị trước bước kế.
- Trừ tổng LCP khỏi n(n+1)/2.
- Kasai chạy O(n) sau khi có thứ tự.

Ôn [bài học](/bai-hoc/icpc-lcp-kasai-dem-chuoi-con/).
