---
title: "Lũy thừa nhanh bằng bình phương liên tiếp"
summary: "Giảm số phép nhân từ n lần xuống khoảng log₂(n) bằng bình phương liên tiếp."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "lũy thừa", "chia để trị", "bình phương", "Python"]
---

## Sau bài này

- Dùng tính chất `aⁿ = (a²)^(n/2)` khi số mũ chẵn.
- Giải thích cách xử lý riêng khi số mũ lẻ.
- Cài đặt thuật toán tính lũy thừa với số mũ nguyên không âm.

## Bình phương thay cho phép nhân lặp

Cách nhân `a` với chính nó `n` lần cần khoảng `n` phép nhân. Ta có thể tính nhanh hơn:

- Nếu `n` chẵn: `aⁿ = (a*a)^(n//2)`.
- Nếu `n` lẻ: giữ lại một `a`, rồi tính `a * (a*a)^(n//2)`.

```python
def luy_thua_nhanh(a, n):
    if n < 0:
        raise ValueError("số mũ phải không âm")
    ket_qua = 1
    while n > 0:
        if n % 2 == 1:
            ket_qua *= a
        a *= a
        n //= 2
    return ket_qua


assert luy_thua_nhanh(3, 5) == 243
assert luy_thua_nhanh(7, 0) == 1
assert luy_thua_nhanh(2, 10) == 1024
```

Mỗi lượt chia đôi `n`; vì vậy số lượt là `O(log n)`. Ví dụ `n = 13` lần lượt có dạng nhị phân `1101`, thể hiện các lũy thừa được kết hợp để tạo kết quả.

Python có sẵn toán tử `**` và hàm `pow`. Bài này giúp hiểu kỹ thuật tính nhanh có thể tái sử dụng, chẳng hạn lũy thừa theo modulo trong một số thuật toán.

## Tự kiểm tra

1. Khi `n = 0`, vì sao hàm trả về `1`?
2. Nếu `n` lẻ, phần nào của kết quả được giữ trước khi chia đôi số mũ?
3. Vì sao thuật toán cần ít lượt hơn cách nhân lặp từng lần?

### Đáp án gợi ý

1. Tích rỗng được quy ước bằng 1, là phần tử trung hòa của phép nhân.
2. Một thừa số `a`.
3. Mỗi lượt giảm số mũ còn một nửa.
