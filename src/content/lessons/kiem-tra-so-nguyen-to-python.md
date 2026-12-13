---
title: "Kiểm tra số nguyên tố bằng thử ước"
summary: "Xác định số nguyên tố bằng cách thử ước đến căn bậc hai của số."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "số nguyên tố", "thử ước", "vòng lặp", "điều kiện"]
---

## Sau bài này

- Nhận biết rằng số nguyên tố là số nguyên lớn hơn 1 chỉ có hai ước dương.
- Viết thuật toán thử các ước có thể có.
- Giải thích vì sao có thể dừng khi bình phương ước thử lớn hơn số cần kiểm tra.

## Thử xem có ước nào không

Số nguyên tố là số nguyên lớn hơn 1 chỉ chia hết cho 1 và chính nó. Vì vậy, các số nhỏ hơn 2 không phải số nguyên tố. Với một số `n` từ 2 trở lên, ta thử chia cho các số bắt đầu từ 2:

```text
ước ← 2
trong khi ước × ước ≤ n:
    nếu n chia hết cho ước:
        kết luận n không nguyên tố
    tăng ước lên 1
nếu chưa tìm thấy ước:
    kết luận n nguyên tố
```

Ví dụ với `21`, thử `2` không chia hết; thử `3` chia hết, nên `21` không nguyên tố. Với `29`, không ước nào từ 2 đến 5 chia hết; đến `6 × 6 > 29` thì có thể dừng.

## Vì sao dừng ở căn bậc hai?

Nếu `n = a × b` và cả hai thừa số đều lớn hơn căn bậc hai của `n`, tích của chúng sẽ lớn hơn `n`. Do đó, nếu `n` có ước khác 1 và chính nó, sẽ có ít nhất một ước không lớn hơn căn bậc hai. Điều kiện `uoc * uoc <= n` kiểm tra giới hạn này mà không cần tính căn bậc hai.

```python
def la_nguyen_to(n):
    if n < 2:
        return False

    uoc = 2
    while uoc * uoc <= n:
        if n % uoc == 0:
            return False
        uoc += 1
    return True


assert la_nguyen_to(2)
assert la_nguyen_to(29)
assert not la_nguyen_to(1)
assert not la_nguyen_to(21)
```

Với số `n` lớn, số lần thử giảm từ gần `n` xuống khoảng căn bậc hai của `n`. Đây vẫn là cách kiểm tra đơn giản, dễ giải thích cho các số vừa phải.

## Thực hành và tự kiểm tra

Lần lượt kiểm tra `37` và `49`. Ghi các ước đã thử đến khi tìm thấy ước hoặc điều kiện dừng đúng.

1. Số `1` có phải số nguyên tố không?
2. Vì sao `49` không cần thử các ước lớn hơn `7`?
3. Điều kiện chia hết trong Python được viết bằng phép toán nào?

### Đáp án gợi ý

1. Không; số nguyên tố phải lớn hơn 1.
2. Vì `7 × 7 = 49`; mọi ước cần thiết đều không lớn hơn căn bậc hai.
3. Phần dư bằng 0, tức `n % uoc == 0`.

