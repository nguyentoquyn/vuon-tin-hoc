---
title: "Cửa sổ trượt có độ dài cố định (Sliding Window)"
summary: "Dịch một cửa sổ độ dài cố định và cập nhật tổng bằng cách bỏ phần tử cũ, thêm phần tử mới."
grades: [7]
topic: "Thuật toán trên dãy"
keywords: ["lớp 7", "cửa sổ trượt", "tổng liên tiếp", "dãy con", "thuật toán"]
---

## Sau bài này

- Nhận ra một nhóm phần tử liên tiếp có độ dài cố định.
- Tính tổng cửa sổ đầu tiên rồi cập nhật khi dịch sang phải.
- So sánh số phép cộng với cách tính lại tổng từ đầu mỗi lần.

## Dịch cửa sổ mà không tính lại

Cho số bước đi trong bảy ngày `[3, 5, 2, 6, 4, 7, 1]`. Tổng của ba ngày đầu là `10`. Khi dịch sang phải một ngày, bỏ số `3` ở ngoài bên trái và cộng số `6` mới đi vào: `10 - 3 + 6 = 13`.

```python
def tong_cac_cua_so(ds, k):
    if k < 1 or k > len(ds):
        raise ValueError("k phải nằm trong khoảng 1 đến độ dài dãy")

    tong = sum(ds[:k])
    ket_qua = [tong]
    for i in range(k, len(ds)):
        tong += ds[i] - ds[i - k]
        ket_qua.append(tong)
    return ket_qua


assert tong_cac_cua_so([3, 5, 2, 6, 4, 7, 1], 3) == [10, 13, 12, 17, 12]
assert tong_cac_cua_so([8, 2], 2) == [10]
```

Với `n` phần tử và cửa sổ dài `k`, cách tính lại từng tổng có thể cần khoảng `n × k` phép cộng. Cách cửa sổ trượt cập nhật mỗi vị trí trong một bước nên cần `O(n)` thời gian, ngoài lần tính tổng cửa sổ đầu.

## Tự kiểm tra

1. Với `[2, 4, 1, 5]`, cửa sổ dài 2 có những tổng nào?
2. Khi dịch cửa sổ sang phải, vì sao phải trừ `ds[i - k]`?
3. Kết quả có bao nhiêu cửa sổ với dãy dài `n` và cửa sổ dài `k`?

### Đáp án gợi ý

1. `[6, 5, 6]`.
2. Đó là phần tử vừa rời khỏi cửa sổ.
3. `n - k + 1`.
