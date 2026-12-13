---
title: "Tìm các số nguyên tố bằng sàng Eratosthenes"
summary: "Đánh dấu bội số của từng số nguyên tố để tìm mọi số nguyên tố không vượt quá n."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "số nguyên tố", "sàng Eratosthenes", "danh sách đánh dấu", "Python"]
---

## Sau bài này

- Phân biệt kiểm tra một số với tìm mọi số nguyên tố trong một khoảng.
- Giải thích vì sao chỉ cần đánh dấu bội từ bình phương của số nguyên tố.
- Cài đặt sàng và ước lượng thời gian, bộ nhớ cần dùng.

## Gạch các hợp số

Muốn liệt kê số nguyên tố từ `2` đến `n`, ta bắt đầu với giả định các số đều có thể là nguyên tố. Với mỗi số nguyên tố `p`, mọi bội của nó lớn hơn `p` là hợp số.

Không cần đánh dấu từ `2*p`: các bội nhỏ hơn `p*p` đã có ước nhỏ hơn `p` và được đánh dấu trước đó. Ta tiếp tục khi `p*p <= n`.

```python
def sang_nguyen_to(n):
    if n < 2:
        return []
    la_nguyen_to = [True] * (n + 1)
    la_nguyen_to[0] = la_nguyen_to[1] = False

    p = 2
    while p * p <= n:
        if la_nguyen_to[p]:
            for boi in range(p * p, n + 1, p):
                la_nguyen_to[boi] = False
        p += 1

    return [x for x in range(2, n + 1) if la_nguyen_to[x]]


assert sang_nguyen_to(1) == []
assert sang_nguyen_to(10) == [2, 3, 5, 7]
```

Mảng đánh dấu có `n + 1` phần tử để truy cập trực tiếp theo giá trị. Sàng dùng `O(n)` bộ nhớ và thời gian xấp xỉ `O(n log log n)`, thích hợp khi cần nhiều số nguyên tố đến một giới hạn vừa phải.

## Tự kiểm tra

1. Vì sao 0 và 1 không được xem là số nguyên tố?
2. Vì sao sàng bắt đầu đánh dấu bội từ `p*p`?
3. Với `n = 3`, vòng lặp đánh dấu có cần chạy không?

### Đáp án gợi ý

1. Số nguyên tố phải lớn hơn 1 và có đúng hai ước dương.
2. Các bội nhỏ hơn đã được đánh dấu bởi một ước nguyên tố nhỏ hơn `p`.
3. Không, vì `2*2 > 3`; danh sách ban đầu đã đúng.
