---
title: "Tra nhanh – UCLN đệ quy"
summary: "Dùng UCLN(a, b) = UCLN(b, a mod b) tới trường hợp dừng b = 0."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy"
keywords: ["lớp 11", "UCLN", "đệ quy", "phép chia lấy dư"]
lesson: "ucln-bang-de-quy"
---

## Quy tắc Euclid

```text
ucln(a, b):
    nếu b = 0: trả a
    ngược lại: trả ucln(b, a mod b)
```

Ví dụ: `(48, 18) → (18, 12) → (12, 6) → (6, 0) → 6`.

## Kiểm tra

- Trường hợp dừng: số thứ hai bằng 0.
- Bước tiếp theo phải giảm bài toán; số dư nhỏ hơn số chia khác 0.
- Với đầu vào không âm, không nhận cặp `(0, 0)`.
- Thử cặp nguyên tố cùng nhau và cặp có một số bằng 0.

Ôn [bài UCLN bằng đệ quy](/bai-hoc/ucln-bang-de-quy/).
