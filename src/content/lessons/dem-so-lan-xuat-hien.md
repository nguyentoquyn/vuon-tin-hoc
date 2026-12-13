---
title: "Đếm số lần xuất hiện trong một dãy"
summary: "Dùng biến đếm để ghi nhận số phần tử thỏa điều kiện qua một lượt duyệt."
grades: [6]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 6", "thuật toán đếm", "biến đếm", "duyệt dãy", "điều kiện"]
---

## Sau bài này

- Phân biệt biến đếm với biến lưu tổng.
- Thiết kế được một lượt duyệt để đếm phần tử phù hợp.
- Xác định kết quả cho dãy rỗng và dãy không có phần tử thỏa điều kiện.

## Khởi đầu từ con số 0

Muốn đếm số lần một giá trị xuất hiện, ta bắt đầu biến đếm bằng `0`. Với mỗi phần tử, chỉ tăng biến khi phần tử thỏa điều kiện.

```text
dem ← 0
với mỗi số trong dãy:
    nếu số = giá_trị_cần_đếm:
        dem ← dem + 1
trả về dem
```

Với dãy `[4, 7, 4, 2, 4]` và giá trị cần đếm là `4`, biến đi qua các giá trị `0 → 1 → 1 → 1 → 2 → 3`. Kết quả là `3`.

## Cài đặt bằng Python

```python
def dem_so_lan(ds, gia_tri):
    dem = 0
    for so in ds:
        if so == gia_tri:
            dem += 1
    return dem


assert dem_so_lan([4, 7, 4, 2, 4], 4) == 3
assert dem_so_lan([1, 2], 9) == 0
assert dem_so_lan([], 9) == 0
```

Thuật toán xét mỗi phần tử một lần, nên số lần kiểm tra tăng cùng độ dài dãy. Không cần sắp xếp dãy trước.

## Biến đếm và tổng khác nhau

Biến `dem` tăng đúng `1` cho mỗi phần tử đạt yêu cầu. Nếu cần tổng các giá trị đạt yêu cầu, biến tích lũy phải cộng chính giá trị đó. Viết tên biến theo ý nghĩa giúp không nhầm hai thao tác.

## Thực hành và tự kiểm tra

Viết thuật toán đếm số chẵn trong `[3, 8, 10, 5, 2]`. Tạo thêm ca thử dãy rỗng và dãy toàn số lẻ.

1. Nếu không có phần tử nào phù hợp, kết quả là gì?
2. Dãy rỗng cần thực hiện mấy lần kiểm tra?
3. Vì sao thuật toán không cần sắp xếp dãy?

### Đáp án gợi ý

1. `0`.
2. Không lần nào; biến đếm giữ nguyên 0.
3. Có thể kiểm tra từng phần tử độc lập, không phụ thuộc thứ tự.
