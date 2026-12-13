---
title: "Tìm một cặp có tổng cho trước bằng hai con trỏ"
summary: "Thu hẹp một dãy đã sắp xếp từ hai đầu để tìm cặp số có tổng mục tiêu."
grades: [7]
topic: "Thuật toán trên dãy đã sắp xếp"
keywords: ["lớp 7", "hai con trỏ", "tổng cặp", "dãy đã sắp xếp", "tìm kiếm"]
---

## Sau bài này

- Dùng hai chỉ số để xét cặp ở hai đầu dãy.
- Chọn đầu cần dịch dựa trên tổng nhỏ hơn hay lớn hơn mục tiêu.
- Nêu được điều kiện dãy tăng dần giúp thuật toán hoạt động.

## Vì sao dịch đúng đầu?

Cho dãy tăng `[1, 3, 4, 6, 8, 10]`, cần tìm tổng `14`. Bắt đầu với `1 + 10 = 11`, còn nhỏ nên bỏ số nhỏ nhất hiện tại bằng cách tăng chỉ số trái. Sau đó `3 + 10 = 13`, tiếp tục tăng trái; `4 + 10 = 14` đã tìm thấy.

```python
def tim_cap(ds, muc_tieu):
    trai, phai = 0, len(ds) - 1
    while trai < phai:
        tong = ds[trai] + ds[phai]
        if tong == muc_tieu:
            return trai, phai
        if tong < muc_tieu:
            trai += 1
        else:
            phai -= 1
    return None


ds = [1, 3, 4, 6, 8, 10]
i, j = tim_cap(ds, 14)
assert (ds[i], ds[j]) == (4, 10)
assert tim_cap(ds, 40) is None
```

Nếu tổng còn nhỏ, mọi cặp dùng số trái hiện tại với một số còn lại cũng không thể lớn hơn tổng ở đầu phải; vì vậy ta bỏ số trái. Nếu tổng quá lớn, bỏ số phải. Mỗi bước làm khoảng tìm kiếm ngắn đi, nên thời gian là `O(n)` sau khi dãy đã được sắp xếp.

## Tự kiểm tra

1. Trong `[2, 4, 7, 9]`, tìm tổng `11`. Cặp nào được tìm thấy?
2. Nếu tổng hiện tại lớn hơn mục tiêu, con trỏ nào dịch vào trong?
3. Vì sao không thể dùng quy tắc này trên một dãy bất kỳ chưa sắp xếp?

### Đáp án gợi ý

1. `2 + 9`.
2. Con trỏ phải dịch sang trái.
3. Giá trị ở bên trái hoặc bên phải không còn có thứ tự bảo đảm để loại bỏ cả một phía.
