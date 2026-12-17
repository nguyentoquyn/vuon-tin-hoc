---
title: "Giảm mất chữ số có nghĩa khi trừ hai số gần nhau"
summary: "Đổi biểu thức tương đương để giữ một hiệu nhỏ trong phép tính chấm động."
grades: [12]
topic: "Ổn định số của biểu thức tính toán"
keywords: ["lớp 12", "catastrophic cancellation", "sai số tương đối", "chấm động", "biến đổi đại số"]
---

## Mục tiêu

- Giải thích khi nào phép trừ làm mất phần chữ số đầu giống nhau.
- Dùng hằng đẳng thức để viết lại hiệu của hai căn gần nhau.
- So kết quả gần đúng với đại lượng mong đợi ở vài thang giá trị.

## Giải thích

Hai số gần nhau có thể đã được lưu với sai số nhỏ. Khi trừ, phần giống nhau bị triệt tiêu và phần chênh lệch có thể cùng cỡ với sai số ban đầu. Vì vậy sai số tương đối của hiệu nhỏ có thể lớn dù mỗi giá trị riêng có sai số tương đối nhỏ.

Với `x >= 0`, ta có `sqrt(x+1) − sqrt(x) = 1 / (sqrt(x+1) + sqrt(x))` trong số học chính xác. Dạng thứ hai có tử số đã biết từ hiệu hai biểu thức dưới căn, nên vẫn giữ chênh lệch ngay cả khi hai giá trị căn lưu gần như bằng nhau.

## Ví dụ

Với chấm động nhị phân độ chính xác kép, ở `x = 1e16` thì `x + 1` có thể làm tròn về `x`. Hai căn bằng nhau trong phép tính trực tiếp. Dạng biến đổi cho kết quả gần `5 × 10⁻⁹`.

```python
from math import sqrt

x = 1e16
tru_truc_tiep = sqrt(x + 1) - sqrt(x)
da_bien_doi = 1 / (sqrt(x + 1) + sqrt(x))
print(tru_truc_tiep, da_bien_doi)  # → 0.0 5e-09
```

## Luyện tập

1. Áp dụng biến đổi để viết lại `sqrt(x + 4) − sqrt(x)` khi `x >= 0`.
2. Nếu `x = 0`, hai dạng trong bài có cùng giá trị nào theo số học chính xác?

## Đáp án gợi ý

1. `4 / (sqrt(x + 4) + sqrt(x))`.
2. Cả hai bằng `1`. Dạng trực tiếp là `sqrt(1) − sqrt(0)`, mẫu số của dạng biến đổi cũng bằng 1.

Xem [cheatsheet của bài](/cheatsheet/so-cham-dong-giam-mat-chu-so-khi-tru/).
