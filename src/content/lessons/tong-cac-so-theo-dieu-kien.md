---
title: "Cộng các giá trị thỏa điều kiện"
summary: "Dùng biến tổng để cộng những phần tử phù hợp khi duyệt qua một dãy."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "biến tổng", "duyệt dãy", "điều kiện", "tích lũy"]
---

## Sau bài này

- Phân biệt biến đếm với biến lưu tổng.
- Thiết kế vòng lặp chỉ cộng phần tử đạt điều kiện.
- Kiểm tra kết quả khi không có phần tử nào phù hợp.

## Tích lũy thay vì đếm

Muốn cộng các số chẵn trong dãy, ta khởi đầu `tong = 0`. Với mỗi số, kiểm tra điều kiện; nếu là số chẵn thì cộng giá trị đó vào tổng.

```text
tong ← 0
với mỗi số x trong dãy:
    nếu x chia hết cho 2:
        tong ← tong + x
trả về tong
```

```python
def tong_so_chan(ds):
    tong = 0
    for x in ds:
        if x % 2 == 0:
            tong += x
    return tong


assert tong_so_chan([3, -2, 0, 7, 4]) == 2
assert tong_so_chan([1, 5]) == 0
assert tong_so_chan([]) == 0
```

`dem` thường tăng từng bước một; `tong` cộng giá trị của phần tử. Số 0 là số chẵn nên không đổi tổng. Dãy rỗng không vào vòng lặp và kết quả vẫn bằng 0.

## Tự kiểm tra

Viết thuật toán cộng các số lớn hơn 10 trong `[4, 12, 15, 7]`.

1. Giá trị cuối của tổng là bao nhiêu?
2. Vì sao phải đặt `tong = 0` trước vòng lặp?
3. Nếu dùng `tong += 1` thay cho `tong += x`, ta tính điều gì?

### Đáp án gợi ý

1. `27`.
2. Để có giá trị ban đầu rõ ràng và đúng khi dãy rỗng.
3. Số phần tử lớn hơn 10, tức là đếm chứ không cộng các giá trị ấy.
