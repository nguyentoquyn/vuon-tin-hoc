---
title: "Xoay vòng các phần tử trong danh sách"
summary: "Dịch các phần tử theo vòng tròn và rút gọn số bước bằng phép chia lấy dư."
grades: [8]
topic: "Thuật toán xử lý danh sách"
keywords: ["lớp 8", "danh sách", "xoay vòng", "chỉ số", "phép chia lấy dư"]
---

## Sau bài này

- Mô tả được phép xoay phải danh sách theo vòng tròn.
- Nhận ra `k` bước trên danh sách dài `n` tương đương `k % n` bước.
- Tạo được danh sách mới mà không làm thay đổi danh sách ban đầu.

## Phần tử cuối quay về đầu

Xoay phải `[1, 2, 3, 4, 5]` một bước được `[5, 1, 2, 3, 4]`. Mỗi phần tử dịch sang phải; phần tử vượt khỏi cuối danh sách quay về vị trí đầu.

```python
def xoay_phai(ds, k):
    if k < 0:
        raise ValueError("Số bước cần không âm")
    if len(ds) == 0:
        return []

    k %= len(ds)
    if k == 0:
        return ds.copy()
    return ds[-k:] + ds[:-k]


assert xoay_phai([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3]
assert xoay_phai([1, 2, 3], 3) == [1, 2, 3]
assert xoay_phai([], 4) == []
```

Danh sách dài 5 mà xoay phải 7 bước thì kết quả giống xoay 2 bước, vì `7 % 5 = 2`. Trường hợp `k == 0` cần trả về bản sao; trong Python, lát cắt `ds[-0:]` chính là cả danh sách và nếu nối tiếp với một lát cắt khác có thể lặp dữ liệu.

## Tự kiểm tra

1. Xoay phải `[A, B, C, D]` ba bước sẽ thành gì?
2. Bao nhiêu bước hiệu quả là 12 khi danh sách dài 4?
3. Vì sao hàm trả về `ds.copy()` khi số bước hiệu quả bằng 0?

### Đáp án gợi ý

1. `[B, C, D, A]`.
2. `12 % 4 = 0` bước.
3. Để trả danh sách mới mà không dùng phép cắt sai trường hợp 0.
