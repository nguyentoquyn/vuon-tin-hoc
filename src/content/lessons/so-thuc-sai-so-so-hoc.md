---
title: "Số thực trong Python và sai số làm tròn"
summary: "Hiểu vì sao một số thập phân được lưu gần đúng và so sánh kết quả tính bằng dung sai."
grades: [11]
topic: "Kiểm thử và hiệu quả chương trình"
keywords: ["lớp 11", "số thực", "sai số", "float", "math.isclose"]
---

## Sau bài này

- Giải thích được vì sao một số phân số thập phân không biểu diễn chính xác bằng dạng nhị phân hữu hạn.
- So sánh kết quả tính gần đúng bằng dung sai phù hợp.
- Chọn cách biểu diễn khác khi cần độ chính xác thập phân cho tiền tệ.

## Giá trị gần đúng

Máy tính lưu số thực với số bit hữu hạn. Một số như `0.1` có khai triển nhị phân vô hạn nên được làm tròn tới giá trị gần nhất có thể lưu. Vì vậy phép tính sau có thể cho kết quả hơi khác `0.3`:

```python
x = 0.1 + 0.2
print(x)  # → 0.30000000000000004
print(x == 0.3)  # → False
```

Không nên kết luận hai kết quả toán học khác nhau chỉ vì phép so sánh bằng cho `False`; chênh lệch có thể do cách biểu diễn hữu hạn.

## So sánh có dung sai

```python
from math import isclose

def gan_bang(a, b):
    return isclose(a, b, rel_tol=1e-9, abs_tol=1e-12)


assert gan_bang(0.1 + 0.2, 0.3)
```

`rel_tol` xét sai lệch tương đối theo độ lớn số; `abs_tol` đặt mức sai lệch tuyệt đối tối thiểu gần 0. Chọn dung sai dựa vào đơn vị và yêu cầu bài toán; không có một ngưỡng đúng cho mọi ứng dụng.

Nếu tính tiền cần quy tắc làm tròn thập phân rõ ràng, có thể dùng `decimal.Decimal` và tạo giá trị từ chuỗi. `float` vẫn phù hợp cho nhiều phép đo, mô phỏng và tính toán khoa học khi chấp nhận sai số.

## Tự kiểm tra

1. Vì sao `0.1` có thể không được lưu chính xác tuyệt đối dưới dạng `float`?
2. Với hai kết quả đo gần nhau, vì sao cần chọn `abs_tol` theo đơn vị?
3. Nên chọn `float` hay `Decimal` khi quy tắc làm tròn tiền phải rõ ràng?

### Đáp án gợi ý

1. Biểu diễn nhị phân hữu hạn không thể lưu chính xác một số có khai triển nhị phân vô hạn.
2. Một sai lệch nhỏ có ý nghĩa khác nhau tùy đơn vị và độ lớn đại lượng.
3. `Decimal` phù hợp hơn khi cần quy tắc thập phân và làm tròn xác định.
