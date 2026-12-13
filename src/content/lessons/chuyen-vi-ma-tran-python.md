---
title: "Chuyển vị ma trận bằng danh sách lồng nhau"
summary: "Đổi hàng thành cột và cột thành hàng, xử lý ma trận hình chữ nhật."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "ma trận", "chuyển vị", "list-of-lists", "Python"]
---

## Sau bài này

- Truy cập phần tử ma trận bằng hai chỉ số.
- Giải thích phép chuyển vị qua việc đổi vai trò hàng và cột.
- Cài đặt chuyển vị cho ma trận chữ nhật và kiểm tra hàng không đều.

## Đổi chỉ số hàng và cột

Ma trận có `h` hàng và `w` cột. Phần tử ở hàng `r`, cột `c` là `mat[r][c]`. Trong ma trận chuyển vị, vị trí đó trở thành hàng `c`, cột `r`; kích thước mới là `w` hàng và `h` cột.

```python
def chuyen_vi(mat):
    if not mat:
        return []
    so_cot = len(mat[0])
    if any(len(hang) != so_cot for hang in mat):
        raise ValueError("các hàng phải có cùng số cột")
    return [
        [mat[r][c] for r in range(len(mat))]
        for c in range(so_cot)
    ]


a = [[1, 2, 3], [4, 5, 6]]
assert chuyen_vi(a) == [[1, 4], [2, 5], [3, 6]]
assert chuyen_vi([]) == []
```

Thuật toán đọc mỗi phần tử một lần, nên thời gian là `O(h × w)`. Kết quả mới cần `O(h × w)` bộ nhớ; hàm trên không thay đổi ma trận ban đầu.

## Tự kiểm tra

1. Ma trận 2 hàng, 3 cột sẽ có kích thước nào sau chuyển vị?
2. Vì sao cần kiểm tra số cột của mỗi hàng?
3. Chuyển vị có đồng nghĩa với xoay ma trận 90 độ không?

### Đáp án gợi ý

1. 3 hàng, 2 cột.
2. List-of-lists có thể chứa hàng ngắn/dài khác nhau; khi đó bảng không phải ma trận chữ nhật.
3. Không; chuyển vị đổi hàng với cột, còn xoay cần sắp xếp lại vị trí theo quy tắc khác.
