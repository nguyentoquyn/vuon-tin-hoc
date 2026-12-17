---
title: "Tra nhanh – Biểu diễn số thực 32 bit theo IEEE 754"
summary: "Kiểm tra hai giá trị số mũ đặc biệt trước khi áp dụng công thức."
grades: [12]
topic: "Biểu diễn thông tin: số chấm động"
keywords: ["lớp 12","IEEE 754","binary32","số mũ lệch","phân số","NaN"]
lesson: "ieee-754-doc-so-thuc-32-bit"
---

## Tách 1–8–23 bit

- **Bit dấu** bằng 1 cho giá trị âm khi áp dụng dấu.
- **Số mũ từ 1 đến 254** dùng mũ `e - 127` và phần trị `1 + f`.
- **Số mũ 0 và f khác 0** dùng mũ `-126` và phần trị `f`.
- **Số mũ 0 và f bằng 0** biểu diễn số không có dấu.
- **Số mũ 255 và f bằng 0** biểu diễn vô cực theo dấu.
- **Số mũ 255 và f khác 0** biểu diễn NaN.

Ôn [bài học đầy đủ](/bai-hoc/ieee-754-doc-so-thuc-32-bit/).
