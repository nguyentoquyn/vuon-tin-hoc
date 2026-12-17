---
title: "Tra nhanh – Dùng bitmask để đọc và thay đổi các bit trạng thái"
summary: "Dùng mặt nạ để thay đổi đúng cờ được chọn trong một giá trị."
grades: [10]
topic: "Biểu diễn cờ trạng thái bằng bit"
keywords: ["lớp 10", "bitmask", "AND", "OR", "XOR", "Python"]
lesson: "mat-na-bit-doc-va-doi-co"
---

## Tra nhanh

- Đếm vị trí bit từ phải sang trái, bắt đầu 0.
- Tạo mặt nạ bit `k` bằng `1 << k`.
- Đọc cờ bằng `(x & mask) != 0`.
- Bật cờ bằng `x | mask`.
- Tắt cờ bằng `x & ~mask`.
- Đảo cờ bằng `x ^ mask`.

Ôn [bài học](/bai-hoc/mat-na-bit-doc-va-doi-co/).
