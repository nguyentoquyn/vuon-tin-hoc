---
title: "Kadane tìm đoạn con có tổng lớn nhất"
summary: "Dùng trạng thái tổng tốt nhất kết thúc tại vị trí hiện tại để xử lý dãy trong một lượt."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "dãy con liên tiếp", "Kadane", "quy hoạch động", "Python"]
---

## Sau bài này

- Phân biệt đoạn liên tiếp với dãy con được phép bỏ qua phần tử.
- Xác định có nên bắt đầu đoạn mới tại phần tử hiện tại.
- Xử lý chính xác dãy chỉ gồm số âm.

## Chọn nối tiếp hay bắt đầu lại

Ta cần tìm **đoạn liên tiếp** có tổng lớn nhất. Gọi `ket_thuc` là tổng lớn nhất của đoạn buộc phải kết thúc ở phần tử hiện tại `x`. Có hai lựa chọn:

- Nối `x` vào đoạn tốt nhất trước đó: `ket_thuc + x`.
- Bỏ đoạn cũ và bắt đầu mới ở `x`.

Do đó `ket_thuc = max(x, ket_thuc + x)`. Một biến khác giữ tổng lớn nhất từng gặp.

```python
def tong_doan_lon_nhat(ds):
    if not ds:
        return None
    ket_thuc = tot_nhat = ds[0]
    for x in ds[1:]:
        ket_thuc = max(x, ket_thuc + x)
        tot_nhat = max(tot_nhat, ket_thuc)
    return tot_nhat


assert tong_doan_lon_nhat([4, -6, 3, 5, -2]) == 8
assert tong_doan_lon_nhat([-7, -2, -5]) == -2
assert tong_doan_lon_nhat([]) is None
```

Thuật toán xét mỗi phần tử một lần (`O(n)`) và chỉ giữ hai giá trị (`O(1)` bộ nhớ phụ). Dãy rỗng được quy ước trả `None`; nếu đề bài dùng quy ước khác, hãy nêu rõ.

## Không nhầm với tổng tiền tố

Tổng tiền tố hỗ trợ nhiều truy vấn tổng đoạn đã cho. Bài này tìm đoạn có tổng lớn nhất trong một lượt, đồng thời cập nhật trạng thái tốt nhất. Đây là hai mục tiêu khác nhau.

## Tự kiểm tra

Với `[-3, 2, -1, 4]`, hãy tính `ket_thuc` sau mỗi phần tử và nêu tổng lớn nhất.

1. Vì sao khởi tạo bằng `0` sẽ sai với dãy toàn số âm nếu đoạn phải không rỗng?
2. Thuật toán có thể bỏ qua một phần tử nằm giữa đoạn không?

### Đáp án gợi ý

`ket_thuc` lần lượt là `-3, 2, 1, 5`; tổng lớn nhất là `5`. Khởi tạo 0 có thể chọn đoạn rỗng; thuật toán chỉ xét đoạn liên tiếp.
