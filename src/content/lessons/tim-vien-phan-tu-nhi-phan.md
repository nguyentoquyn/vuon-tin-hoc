---
title: "Tìm vị trí đầu và cuối bằng tìm kiếm nhị phân"
summary: "Dùng hai biên tìm kiếm để xác định đoạn chứa mọi lần xuất hiện của giá trị trong dãy đã sắp xếp."
grades: [11]
topic: "Cài đặt thuật toán sắp xếp và tìm kiếm"
keywords: ["lớp 11", "tìm kiếm nhị phân", "lower bound", "upper bound", "Python"]
---

## Sau bài này

- Nêu được vì sao tìm kiếm nhị phân cần dãy đã sắp xếp.
- Tìm vị trí đầu tiên có giá trị lớn hơn hoặc bằng mục tiêu.
- Dùng hai vị trí biên để lấy toàn bộ đoạn giá trị lặp.

## Tìm ranh giới thay vì một vị trí bất kỳ

Trong dãy `[2, 4, 4, 4, 9]`, tìm kiếm nhị phân thông thường có thể dừng ở bất kỳ số `4` nào. Nhưng có bài toán cần biết số `4` đầu tiên và vị trí ngay sau số `4` cuối cùng.

Ta giữ đoạn chưa loại trừ là nửa mở `[trai, phai)`. Ở mỗi bước lấy `giua`; nếu `ds[giua] < x`, ranh giới phải nằm bên phải, còn lại ranh giới có thể ở `giua` hoặc trước đó.

```python
def can_duoi(ds, x):
    trai, phai = 0, len(ds)
    while trai < phai:
        giua = (trai + phai) // 2
        if ds[giua] < x:
            trai = giua + 1
        else:
            phai = giua
    return trai


def can_tren(ds, x):
    trai, phai = 0, len(ds)
    while trai < phai:
        giua = (trai + phai) // 2
        if ds[giua] <= x:
            trai = giua + 1
        else:
            phai = giua
    return trai


ds = [2, 4, 4, 4, 9]
assert (can_duoi(ds, 4), can_tren(ds, 4)) == (1, 4)
assert ds[can_duoi(ds, 4):can_tren(ds, 4)] == [4, 4, 4]
assert can_duoi(ds, 5) == can_tren(ds, 5)
```

`can_duoi` trả vị trí đầu tiên có giá trị `>= x`; `can_tren` trả vị trí đầu tiên có giá trị `> x`. Nếu hai vị trí bằng nhau thì `x` không xuất hiện. Mỗi lần lặp thu hẹp đoạn khoảng một nửa, nên thời gian là `O(log n)`.

## Tự kiểm tra

Với `ds = [1, 3, 3, 6]`, hãy xác định `can_duoi(ds, 3)`, `can_tren(ds, 3)` và lát cắt biểu diễn các số `3`.

1. Dãy chưa sắp xếp có dùng hai hàm này trực tiếp được không?
2. Nếu mục tiêu không có trong dãy, hai biên cho biết điều gì?

### Đáp án gợi ý

1. Không; quan hệ thứ tự cần đúng để loại bỏ nửa dãy an toàn.
2. Hai biên bằng nhau; vị trí đó là nơi có thể chèn mục tiêu mà vẫn giữ thứ tự.
