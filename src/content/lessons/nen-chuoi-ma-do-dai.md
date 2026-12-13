---
title: "Nén các ký tự lặp liên tiếp"
summary: "Gom những ký tự giống nhau đứng cạnh nhau thành ký tự kèm số lần lặp."
grades: [8]
topic: "Thuật toán xử lý chuỗi"
keywords: ["lớp 8", "chuỗi", "nén dữ liệu", "đếm lặp", "thuật toán"]
---

## Sau bài này

- Phân biệt ký tự lặp liên tiếp với ký tự chỉ xuất hiện nhiều lần rải rác.
- Duyệt chuỗi một lượt để tạo các nhóm ký tự.
- Nhận ra cách nén đơn giản này có thể làm dữ liệu dài hơn.

## Chỉ gom các ký tự đứng cạnh nhau

Chuỗi `aaabbc` có ba chữ `a` liên tiếp, rồi hai chữ `b`, rồi một chữ `c`. Có thể biểu diễn thành `[('a', 3), ('b', 2), ('c', 1)]`. Chuỗi `abca` không rút gọn thành một nhóm `a`, vì hai chữ `a` không đứng cạnh nhau.

```python
def nen_chuoi(s):
    if s == "":
        return []

    ket_qua = []
    ky_tu_hien_tai = s[0]
    so_lan = 1
    for ky_tu in s[1:]:
        if ky_tu == ky_tu_hien_tai:
            so_lan += 1
        else:
            ket_qua.append((ky_tu_hien_tai, so_lan))
            ky_tu_hien_tai = ky_tu
            so_lan = 1
    ket_qua.append((ky_tu_hien_tai, so_lan))
    return ket_qua


assert nen_chuoi("aaabbc") == [("a", 3), ("b", 2), ("c", 1)]
assert nen_chuoi("abca") == [("a", 1), ("b", 1), ("c", 1), ("a", 1)]
assert nen_chuoi("") == []
```

Mỗi ký tự được xét một lần nên thời gian là `O(n)`. Kết quả được lưu thành danh sách cặp để không nhập nhằng giữa ký tự số và số lần lặp. Đây là minh họa về xử lý chuỗi; nó không mã hóa bí mật và không phải lúc nào cũng tiết kiệm bộ nhớ.

## Tự kiểm tra

1. Chuỗi `xxxxx` được gom thành cặp nào?
2. Vì sao `aabaa` có ba nhóm thay vì một nhóm `a`?
3. Với chuỗi không có ký tự nào lặp cạnh nhau, dạng nén có thể dài hơn ở điểm nào?

### Đáp án gợi ý

1. `[('x', 5)]`.
2. Có ba nhóm: `aa`, `b`, `aa`.
3. Mỗi ký tự vẫn cần một cặp ký tự và số lượng, nên phần biểu diễn tốn thêm chỗ.
