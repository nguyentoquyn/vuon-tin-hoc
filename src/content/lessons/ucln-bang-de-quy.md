---
title: "Tìm ước chung lớn nhất bằng đệ quy"
summary: "Dùng phép chia lấy dư để biến bài toán tìm UCLN thành một bài toán nhỏ hơn."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy"
keywords: ["lớp 11", "đệ quy", "UCLN", "phép chia lấy dư", "Python"]
---

## Sau bài này

- Nhận ra trường hợp dừng trong thuật toán Euclid.
- Theo dõi được các lời gọi đệ quy với số nhỏ dần.
- Giải thích vì sao lời gọi tiếp theo tiến gần tới trường hợp dừng.

## Thuật toán Euclid

Với hai số nguyên không âm `a`, `b` không đồng thời bằng 0, nếu chia `a` cho `b` được thương và số dư `r`, thì `UCLN(a, b) = UCLN(b, r)`. Số dư nhỏ hơn `b`, nên bài toán giảm dần. Khi số thứ hai bằng 0, số thứ nhất là UCLN.

Ví dụ:

```text
UCLN(48, 18) → UCLN(18, 12)
            → UCLN(12, 6)
            → UCLN(6, 0)
            → 6
```

## Cài đặt có trường hợp dừng

```python
def ucln(a, b):
    if a < 0 or b < 0 or (a == 0 and b == 0):
        raise ValueError("cần hai số không âm và không đồng thời bằng 0")
    if b == 0:
        return a
    return ucln(b, a % b)


assert ucln(48, 18) == 6
assert ucln(21, 0) == 21
assert ucln(0, 12) == 12
```

`b == 0` là trường hợp dừng. Mỗi lời gọi khác chuyển từ `(a, b)` sang `(b, a % b)`. Vì số dư giảm, quá trình sẽ tới 0 với các đầu vào đã quy định. Nếu quên trường hợp dừng, hàm sẽ tiếp tục gọi chính nó.

## Đệ quy không phải phép màu

Mỗi lời gọi được lưu cho tới khi hàm trả kết quả. Ở đây, số lời gọi ít vì số dư giảm nhanh. Với một bài toán khác, cần cân nhắc độ sâu lời gọi và có thể chọn vòng lặp thay thế.

## Thực hành và tự kiểm tra

Tính tay `UCLN(30, 21)`, ghi các cặp số cho tới khi số thứ hai bằng 0. Sau đó thay đầu vào để thử hai số có UCLN bằng 1.

1. Trường hợp dừng của `ucln` là gì?
2. Lời gọi sau `ucln(30, 21)` là gì?
3. Vì sao số dư giúp bài toán nhỏ dần?

### Đáp án gợi ý

1. Khi `b == 0`, trả `a`.
2. `ucln(21, 9)`.
3. Với phép chia số nguyên, số dư không âm và nhỏ hơn số chia khác 0.
