---
title: "Dùng phép chia lấy dư để kiểm tra điều kiện"
summary: "Đọc phần dư của phép chia và dùng phần dư 0 để kiểm tra tính chia hết."
grades: [6]
topic: "Thuật toán và biểu diễn thuật toán"
keywords: ["lớp 6", "chia lấy dư", "chia hết", "số chẵn", "điều kiện"]
---

## Sau bài này

- Giải thích được thương và số dư trong một phép chia nguyên.
- Dùng phần dư để kiểm tra một số có chia hết cho số khác không.
- Kết hợp phép kiểm tra với điều kiện trong thuật toán.

## Phần dư cho biết điều gì?

Khi chia số nguyên không âm `a` cho số nguyên dương `b`, ta có thể viết `a = q × b + r`, trong đó `q` là thương nguyên và `r` là phần dư từ 0 đến `b - 1`.

- `24 ÷ 6` dư `0`, nên 24 chia hết cho 6.
- `24 ÷ 5` dư `4`, nên 24 không chia hết cho 5.
- Số nguyên chia cho 2 dư `0` là số chẵn; dư `1` là số lẻ.

Trong nhiều ngôn ngữ, phép `%` lấy phần dư. Mã giả có thể viết `a mod b`:

```text
nếu n mod 2 = 0 thì
    nói "số chẵn"
ngược lại
    nói "số lẻ"
```

Phép chia lấy dư không xác định khi `b = 0`; hãy bảo đảm số chia khác 0.

## Áp dụng trong một lượt duyệt

Muốn đếm số chẵn trong `[3, 8, 11, 14]`, duyệt từng số và tăng bộ đếm khi `số mod 2 = 0`. Hai số `8` và `14` thỏa điều kiện, nên bộ đếm cuối là 2.

## Thực hành và tự kiểm tra

Kiểm tra các số `0`, `7`, `10`, `15` là chẵn hay lẻ. Sau đó dùng `n mod 3 = 0` để tìm số chia hết cho 3 trong `[2, 6, 10, 12]`.

1. `17 mod 5` bằng bao nhiêu?
2. Điều kiện nào nhận biết số chia hết cho 3?
3. Vì sao không được tính `a mod 0`?

### Đáp án gợi ý

1. `2`, vì `17 = 3 × 5 + 2`.
2. Phần dư bằng 0.
3. Không thể chia cho 0; phép toán không xác định.
