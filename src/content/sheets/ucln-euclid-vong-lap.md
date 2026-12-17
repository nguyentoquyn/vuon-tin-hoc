---
title: "Tra nhanh – Tìm ước chung lớn nhất bằng thuật toán Euclid"
summary: "Thay cặp (a, b) bằng (b, a % b) cho tới khi b bằng 0."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "UCLN", "Euclid", "while", "số dư"]
lesson: "ucln-euclid-vong-lap"
---

## Khung thuật toán

~~~python
def ucln(a, b):
    while b != 0:
        a, b = b, a % b
    return a


assert ucln(48, 18) == 6
assert ucln(0, 7) == 7
assert ucln(7, 0) == 7
~~~

- Điều kiện dừng: b = 0.
- Cặp tiếp theo: (b, a mod b).
- Ví dụ: (48, 18) → (18, 12) → (12, 6) → (6, 0).
- Bản lặp cập nhật biến; bản đệ quy gọi lại hàm.
- Quy ước trong bài: số không âm, không đồng thời bằng 0.

Ôn [bài UCLN Euclid lặp](/bai-hoc/ucln-euclid-vong-lap/).
