---
title: "Tra nhanh – Quickselect và thứ hạng k"
summary: "Phân hoạch thành ba nhóm rồi tiếp tục duy nhất ở nhóm chứa đáp án."
grades: [11]
topic: "Thuật toán chọn theo thứ hạng"
keywords: ["lớp 11", "Quickselect", "phân hoạch", "thứ hạng", "Python"]
lesson: "tim-gia-tri-thu-k-bang-quickselect"
---

## Tra nhanh

- Kiểm tra `1 <= k <= n`.
- Chọn chốt từ các giá trị đang xét.
- Lập ba nhóm nhỏ hơn, bằng và lớn hơn chốt.
- Trong nhóm nhỏ, giữ `k` như cũ.
- Trong nhóm bằng, trả về chốt.
- Trong nhóm lớn, trừ kích thước nhóm nhỏ và nhóm bằng khỏi `k`.

Ôn [bài học](/bai-hoc/tim-gia-tri-thu-k-bang-quickselect/).
