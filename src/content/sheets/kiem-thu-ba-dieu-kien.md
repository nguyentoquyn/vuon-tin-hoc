---
title: "Tra nhanh – Kiểm thử ba điều kiện"
summary: "Có tám tổ hợp đúng/sai; bảng chân trị cho biết nhánh nào cho phép hành động."
grades: [8]
topic: "Kiểm thử điều kiện logic"
keywords: ["lớp 8", "bảng chân trị", "AND", "NOT", "ca kiểm thử"]
lesson: "kiem-thu-ba-dieu-kien"
---

## Cách lập bảng

- Ba biến Boolean có `2³ = 8` tổ hợp.
- `A and B and not C` chỉ đúng khi `A=True`, `B=True`, `C=False`.
- Đánh giá từng hàng theo biểu thức, không đoán theo tên biến.
- Với `n` điều kiện, số tổ hợp đầy đủ là `2ⁿ`.

```python
from itertools import product
for ca in product([False, True], repeat=3):
    ket_qua = ca[0] and ca[1] and not ca[2]
```

Ôn [bài Kiểm thử tổ hợp ba điều kiện](/bai-hoc/kiem-thu-ba-dieu-kien/).
