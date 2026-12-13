---
title: "Đổi số thập phân không âm sang nhị phân"
summary: "Dùng phép chia lấy dư liên tiếp để tìm các bit từ phải sang trái."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "nhị phân", "hệ cơ số", "phép chia lấy dư", "bit"]
---

## Sau bài này

- Giải thích được giá trị của từng chữ số nhị phân theo lũy thừa của 2.
- Đổi được số nguyên không âm sang dạng nhị phân bằng phép chia lấy dư.
- Xử lý riêng số 0 và đọc kết quả theo đúng thứ tự.

## Mỗi bit là một vị trí

Số nhị phân chỉ dùng hai chữ số `0` và `1`. Từ phải sang trái, các vị trí có giá trị `1, 2, 4, 8, 16, ...`. Vì vậy `1101₂` có giá trị `8 + 4 + 0 + 1 = 13`.

## Tìm các bit bằng phép chia

Chia số cho 2 nhiều lần. Mỗi số dư là bit cuối cùng của số đang xét. Ghi các số dư theo thứ tự tìm được, rồi đảo lại.

```text
số = 13
13 chia 2 → thương 6, dư 1
6 chia 2  → thương 3, dư 0
3 chia 2  → thương 1, dư 1
1 chia 2  → thương 0, dư 1
đọc dư ngược lại → 1101
```

```python
def sang_nhi_phan(n):
    if n < 0:
        raise ValueError("Chỉ nhận số nguyên không âm")
    if n == 0:
        return "0"

    cac_bit = []
    while n > 0:
        cac_bit.append(str(n % 2))
        n //= 2
    return "".join(reversed(cac_bit))


assert sang_nhi_phan(0) == "0"
assert sang_nhi_phan(13) == "1101"
assert sang_nhi_phan(32) == "100000"
```

Các số dư được tìm từ bit thấp nhất tới bit cao nhất, nên danh sách cần đảo trước khi ghép thành chuỗi. Trường hợp 0 phải được xử lý trước vòng lặp; nếu không, kết quả sẽ là chuỗi rỗng.

## Tự kiểm tra

1. `1011₂` bằng bao nhiêu trong hệ thập phân?
2. Khi đổi số 10, các số dư xuất hiện theo thứ tự nào?
3. Vì sao phải đảo các số dư trước khi tạo kết quả?

### Đáp án gợi ý

1. `8 + 0 + 2 + 1 = 11`.
2. `0, 1, 0, 1`.
3. Phép chia liên tiếp tìm bit phải trước; cách viết nhị phân đặt bit trái trước.
