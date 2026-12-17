---
title: "Khi nào đổi tiền bằng thuật toán tham lam cho kết quả sai?"
summary: "So sánh lựa chọn đồng tiền lớn nhất với lời giải tối ưu và tìm ví dụ phản chứng."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: thuật toán tham lam"
keywords: ["lớp 11", "tham lam", "đổi tiền", "phản ví dụ", "quy hoạch động"]
---

## Sau bài này

- Mô phỏng cách đổi tiền tham lam.
- Tìm bộ mệnh giá mà lựa chọn cục bộ không tạo lời giải tối ưu.
- Giải thích vì sao cần chứng minh trước khi dùng một quy tắc tham lam.

## Thử lấy đồng lớn nhất trước

Với mệnh giá `[1, 3, 4]` và số tiền `6`, cách tham lam lấy đồng lớn nhất không vượt quá số còn lại:

```text
6 → lấy 4, còn 2
2 → lấy 1, còn 1
1 → lấy 1, còn 0
Kết quả tham lam: 3 đồng
```

Nhưng lời giải tốt hơn là `3 + 3`, chỉ cần 2 đồng. Vì vậy, “chọn lớn nhất trước” không phải lúc nào cũng đúng với mọi bộ mệnh giá.

```python
def doi_tien_tham_lam(menh_gia, so_tien):
    if so_tien < 0 or any(m <= 0 for m in menh_gia):
        raise ValueError("cần số tiền không âm và mệnh giá dương")
    con_lai = so_tien
    cac_dong = []
    for m in sorted(menh_gia, reverse=True):
        while con_lai >= m:
            cac_dong.append(m)
            con_lai -= m
    return cac_dong if con_lai == 0 else None


assert doi_tien_tham_lam([1, 3, 4], 6) == [4, 1, 1]
```

Ta có thể tìm số đồng tối thiểu bằng quy hoạch động: với mỗi số tiền `s`, thử mọi mệnh giá `m <= s` và lấy `dp[s-m] + 1` nhỏ nhất. Thuật toán tham lam chỉ an toàn khi có lập luận hoặc điều kiện đảm bảo lựa chọn cục bộ luôn dẫn tới tối ưu.

## Tự kiểm tra

1. Kết quả tối ưu cho mệnh giá `[1, 3, 4]`, số tiền 6 là gì?
2. Ví dụ 6 có tác dụng gì khi ai đó khẳng định tham lam luôn tối ưu?
3. Với mệnh giá `[1, 5, 10]`, thử đổi 18 theo cách tham lam.

### Đáp án gợi ý

1. Hai đồng `3 + 3`.
2. Đây là phản ví dụ bác bỏ khẳng định phổ quát.
3. `10 + 5 + 1 + 1 + 1`, năm đồng; đây chỉ là kết quả mô phỏng, cần lập luận riêng để chứng minh tối ưu cho hệ mệnh giá đó.
