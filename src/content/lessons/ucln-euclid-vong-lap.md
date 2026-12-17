---
title: "Tìm ước chung lớn nhất bằng thuật toán Euclid"
summary: "Lặp phép chia lấy dư cho tới khi số dư bằng 0, không cần lời gọi đệ quy."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "UCLN", "Euclid", "vòng lặp", "chia lấy dư", "Python"]
---

## Sau bài này

- Mô phỏng được phép biến đổi cặp số trong thuật toán Euclid.
- Viết phiên bản dùng while thay cho lời gọi đệ quy.
- Chọn rõ cách xử lý số âm và cặp đầu vào 0, 0.

## Lặp phép chia lấy dư

Với hai số nguyên dương a và b, nếu a chia b dư r thì UCLN(a, b) = UCLN(b, r). Tiếp tục thay cặp số cho tới khi số thứ hai bằng 0; số thứ nhất khi đó là UCLN.

~~~text
UCLN(48, 18) → UCLN(18, 12)
            → UCLN(12, 6)
            → UCLN(6, 0)
            → 6
~~~

Đây cũng là ý tưởng của cách đệ quy ở bài khác. Bản lặp cập nhật hai biến trong một vòng, nên không cần giữ các lời gọi đang chờ kết quả.

## Cài đặt bằng Python

~~~python
def ucln_lap(a, b):
    if a < 0 or b < 0 or (a == 0 and b == 0):
        raise ValueError("cần hai số không âm, không đồng thời bằng 0")

    while b != 0:
        a, b = b, a % b
    return a


assert ucln_lap(48, 18) == 6
assert ucln_lap(21, 0) == 21
assert ucln_lap(0, 12) == 12
~~~

Mỗi vòng thay b bằng số dư nhỏ hơn b, nên quá trình tiến tới 0. Thuật toán chạy nhanh cả với số lớn; số vòng tăng chậm theo độ lớn đầu vào.

## Thực hành và tự kiểm tra

Tính UCLN(84, 30) bằng tay, ghi lại từng cặp trước khi số thứ hai bằng 0.

1. Cặp tiếp theo sau (84, 30) là gì?
2. Kết quả cuối cùng là bao nhiêu?
3. Điểm khác nhau chính giữa bản lặp này và bản đệ quy là gì?

### Đáp án gợi ý

1. (30, 24).
2. `6`.
3. Bản lặp cập nhật biến trong vòng while; bản đệ quy gọi lại chính hàm với cặp số mới.
