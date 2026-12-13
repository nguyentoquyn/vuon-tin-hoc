---
title: "Tra nhanh · Bước ULP trong miền chuẩn hóa"
summary: "Tính khoảng cách đến số lớn hơn kề theo số mũ và độ chính xác."
grades: [12]
topic: "Độ phân giải của biểu diễn chấm động"
keywords: ["lớp 12", "ULP", "số chấm động", "phần định trị", "số mũ"]
lesson: "so-cham-dong-khoang-cach-giua-hai-gia-tri-ulp"
---

## Tra nhanh

- Gọi `p` là số bit có nghĩa, gồm bit 1 đầu.
- Xác định `e` sao cho giá trị thuộc `[2**e, 2**(e+1))`.
- Bước trong miền chuẩn hóa là `2**(e - p + 1)`.
- Với `p` cố định, tăng `e` lên 1 làm bước tăng gấp đôi.
- Ở ranh giới, kiểm tra riêng số kề trái và số kề phải.
- Dùng quy tắc riêng khi xét số dưới chuẩn, số 0 hoặc cực trị của định dạng.

Ôn [bài học](/bai-hoc/so-cham-dong-khoang-cach-giua-hai-gia-tri-ulp/).
