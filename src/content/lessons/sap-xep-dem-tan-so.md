---
title: "Sắp xếp nhanh miền giá trị nhỏ bằng bảng đếm"
summary: "Đếm số lần xuất hiện của từng giá trị nguyên rồi dựng lại dãy theo thứ tự."
grades: [7]
topic: "Thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 7", "sắp xếp đếm", "bảng tần số", "miền giá trị", "Python"]
---

## Sau bài này

- Dùng bảng đếm khi các giá trị nguyên nằm trong một miền nhỏ.
- Dựng lại dãy có thứ tự từ số lần xuất hiện.
- Nêu điều kiện khiến sắp xếp đếm không phù hợp.

## Đếm thay vì so sánh từng cặp

Với dãy `[3, 1, 2, 3, 1]`, mọi số nằm trong đoạn từ 1 đến 3. Ta có thể đếm số lần xuất hiện của từng giá trị: `1` hai lần, `2` một lần, `3` hai lần; rồi ghi lại theo thứ tự tăng.

```python
def sap_xep_dem(ds, gia_tri_lon_nhat):
    tan_so = [0] * (gia_tri_lon_nhat + 1)
    for x in ds:
        if not 0 <= x <= gia_tri_lon_nhat:
            raise ValueError("giá trị ngoài miền đã khai báo")
        tan_so[x] += 1

    ket_qua = []
    for x, so_lan in enumerate(tan_so):
        ket_qua.extend([x] * so_lan)
    return ket_qua


assert sap_xep_dem([3, 1, 2, 3, 1], 3) == [1, 1, 2, 3, 3]
assert sap_xep_dem([], 0) == []
```

Với `n` phần tử và miền gồm `k` giá trị, thời gian là `O(n + k)` và bảng đếm cần `O(k)` bộ nhớ. Nếu `k` rất lớn so với `n`, bảng sẽ lãng phí chỗ; khi đó nên cân nhắc thuật toán khác.

## Tự kiểm tra

Với `[4, 2, 4, 2, 2]`, hãy ghi tần số của 2, 3 và 4.

1. Dãy sau khi dựng lại theo thứ tự tăng là gì?
2. Vì sao cần biết miền giá trị trước?
3. Có nên tạo bảng hàng tỷ ô cho dãy chỉ có 20 phần tử không?

### Đáp án gợi ý

1. Tần số lần lượt là 3, 0 và 2; kết quả `[2, 2, 2, 4, 4]`.
2. Để cấp bảng đếm đủ chỉ số và kiểm tra giá trị đầu vào.
3. Không; bảng đếm sẽ lớn hơn nhiều so với dữ liệu cần xử lý.
