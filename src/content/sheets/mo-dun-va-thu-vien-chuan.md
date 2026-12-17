---
title: "Tra nhanh – Mô-đun và thư viện chuẩn"
summary: "Nhập mô-đun để gọi công cụ có sẵn hoặc tái sử dụng mã."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "import", "module", "thư viện chuẩn"]
lesson: "mo-dun-va-thu-vien-chuan"
---

## Cú pháp nhanh

```python
import math
math.gcd(18, 24)       # 6

import statistics as stats
stats.mean([7, 8, 9])  # 8
```

- `import ten_module`: gọi hàm với tiền tố `ten_module.`.
- `import ten_module as ten_ngan`: đặt bí danh.
- `from math import sqrt`: nhập riêng tên cần dùng.
- Thư viện chuẩn đi kèm Python; gói ngoài có thể cần cài thêm.
- Tránh đặt tệp dự án tên như `math.py`, vì có thể che mô-đun chuẩn.

Xem [bài Mô-đun và thư viện chuẩn](/bai-hoc/mo-dun-va-thu-vien-chuan/).

