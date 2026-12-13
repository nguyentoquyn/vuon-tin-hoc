---
title: "Cài đặt sắp xếp chèn bằng Python"
summary: "Chèn từng phần tử vào đoạn bên trái đã có thứ tự và giữ dãy tăng dần."
grades: [7]
topic: "Thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 7", "sắp xếp chèn", "insertion sort", "Python", "dãy"]
---

## Sau bài này

- Mô tả đoạn đã sắp xếp và phần chưa xử lý.
- Dời phần tử lớn hơn sang phải để mở chỗ chèn.
- Kiểm tra thuật toán với dãy rỗng, dãy có phần tử lặp và dãy giảm dần.

## Mở rộng đoạn đã có thứ tự

Sắp xếp chèn bắt đầu với phần tử đầu tiên, coi đó là đoạn đã sắp xếp. Mỗi lượt lấy phần tử kế tiếp, gọi là `x`, rồi dịch các phần tử lớn hơn `x` sang phải. Khi tìm được chỗ trống, đặt `x` vào đó.

```python
def sap_xep_chen(ds):
    ket_qua = ds.copy()
    for i in range(1, len(ket_qua)):
        x = ket_qua[i]
        j = i - 1
        while j >= 0 and ket_qua[j] > x:
            ket_qua[j + 1] = ket_qua[j]
            j -= 1
        ket_qua[j + 1] = x
    return ket_qua


assert sap_xep_chen([5, 2, 4, 2]) == [2, 2, 4, 5]
assert sap_xep_chen([]) == []
assert sap_xep_chen([3, 1]) == [1, 3]
```

Ta dùng dấu `>` chứ không dùng `>=`. Khi hai giá trị bằng nhau, phần tử cũ không bị vượt qua; vì vậy thứ tự tương đối của các giá trị bằng nhau được giữ.

## Chi phí

Với dãy gần có thứ tự, số lần dịch chuyển có thể ít. Trường hợp xấu như dãy giảm dần cần khoảng `n × (n - 1) / 2` lần dịch chuyển, tức thời gian `O(n²)`. Hàm trên sao chép đầu vào nên dùng thêm `O(n)` bộ nhớ.

## Tự kiểm tra

Chèn `4` vào đoạn đã sắp xếp `[1, 3, 6, 8]`.

1. Những phần tử nào phải dịch sang phải?
2. Vì sao dùng `>` giúp giữ thứ tự với phần tử bằng nhau?
3. Dãy nào khiến số lần dịch chuyển tăng nhiều nhất?

### Đáp án gợi ý

1. `6` và `8`.
2. Phần tử mới không đi trước phần tử cũ có cùng giá trị.
3. Dãy giảm dần.
