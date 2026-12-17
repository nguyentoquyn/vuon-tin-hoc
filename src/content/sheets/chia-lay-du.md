---
title: "Tra nhanh – Phép chia lấy dư"
summary: "Dùng phần dư để nhận biết tính chẵn lẻ và chia hết."
grades: [6]
topic: "Thuật toán và biểu diễn thuật toán"
keywords: ["lớp 6", "phần dư", "chia hết", "số chẵn"]
lesson: "chia-lay-du-va-dieu-kien"
---

## Quy tắc

- `a mod b` là phần dư khi chia `a` cho `b` (với `b ≠ 0`).
- `a mod b = 0` nghĩa là `a` chia hết cho `b`.
- Số nguyên không âm `n` chẵn khi `n mod 2 = 0`; lẻ khi phần dư là `1`.
- Ví dụ: `17 mod 5 = 2`; `18 mod 3 = 0`.

## Trong điều kiện

```text
nếu n mod 2 = 0:
    thông báo "chẵn"
ngược lại:
    thông báo "lẻ"
```

Không chia lấy dư cho `0`. Cách ghi toán tử có thể là `mod`, `%` hoặc khối “phần dư”, tùy môi trường.

Ôn [bài Dùng phép chia lấy dư để kiểm tra điều kiện](/bai-hoc/chia-lay-du-va-dieu-kien/).
