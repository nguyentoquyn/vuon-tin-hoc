---
title: "Tra nhanh – Kiểm tra số nguyên tố"
summary: "Thử các ước từ 2 đến khi bình phương ước vượt quá số cần xét."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "số nguyên tố", "thử ước", "điều kiện dừng"]
lesson: "kiem-tra-so-nguyen-to-python"
---

## Mẫu kiểm tra

```python
def la_nguyen_to(n):
    if n < 2:
        return False
    uoc = 2
    while uoc * uoc <= n:
        if n % uoc == 0:
            return False
        uoc += 1
    return True


assert la_nguyen_to(2)
assert not la_nguyen_to(1)
assert not la_nguyen_to(49)
```

- Số nguyên tố là số nguyên lớn hơn 1, chỉ có hai ước dương.
- Nếu tìm được ước chia hết → không nguyên tố.
- Dừng khi `uoc * uoc > n`; nếu có ước, sẽ có một ước không lớn hơn căn bậc hai.
- Kiểm tra nhanh: `29` nguyên tố; `21` không nguyên tố vì chia hết cho 3.

Xem [bài Kiểm tra số nguyên tố](/bai-hoc/kiem-tra-so-nguyen-to-python/).

