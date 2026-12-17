---
title: "Tìm giá trị lớn thứ hai trong các giá trị phân biệt"
summary: "Giữ hai ứng viên qua một lượt duyệt và xử lý khi giá trị lớn nhất xuất hiện nhiều lần."
grades: [9]
topic: "Thuật toán duyệt và giữ ứng viên"
keywords: ["lớp 9", "duyệt dãy", "lớn thứ hai", "giá trị trùng", "Python"]
---

## Mục tiêu

- Giải thích vì sao hai lần xuất hiện của cùng một giá trị chỉ tạo một mức.
- Cập nhật hai ứng viên lớn nhất sau khi đọc thêm một phần tử.
- Báo kết quả không tồn tại khi gặp ít hơn hai giá trị phân biệt.

## Giải thích

Giữ `lon` và `nhi` là hai giá trị phân biệt lớn nhất đã thấy, với `None` biểu thị chỗ còn trống. Nếu đọc được mức cao mới, đẩy mức đứng đầu cũ xuống thứ hai. Nếu giá trị nhỏ hơn `lon` nhưng tốt hơn `nhi` thì chỉ thay `nhi`. Mỗi phần tử cần xử lý một lần và chỉ có hai ứng viên cần lưu.

## Ví dụ

Dãy độ cao `[6, 9, 9, 4, 8]` lần lượt cho hai ứng viên `(6, None)`, `(9, 6)`, `(9, 6)`, `(9, 6)`, `(9, 8)`.

```python
def lon_thu_hai(day):
    lon = nhi = None
    for x in day:
        if lon is None or x > lon:
            lon, nhi = x, lon
        elif x < lon and (nhi is None or x > nhi):
            nhi = x
    return nhi

print(lon_thu_hai([6, 9, 9, 4, 8]))  # → 8
assert lon_thu_hai([]) is None
assert lon_thu_hai([0, -2, -2]) == -2
```

## Luyện tập

1. Dãy `[-3, -7, -3, -4]` cho kết quả nào?
2. Hàm trả gì cho `[12, 12]`? Giải thích vì sao khởi tạo `nhi = 0` có thể cho kết quả sai.

## Đáp án gợi ý

1. `-4`, vì nó đứng sau mức cao nhất `-3` và lớn hơn `-7`.
2. Hàm trả `None`. Số `0` có thể lớn hơn mọi phần tử âm dù 0 chưa hề xuất hiện.

Xem [cheatsheet của bài](/cheatsheet/tim-phan-tu-thu-hai-phan-biet/).
