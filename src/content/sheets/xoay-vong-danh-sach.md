---
title: "Tra nhanh – Xoay vòng danh sách"
summary: "Rút gọn số bước bằng modulo và ghép hai lát cắt khi xoay phải."
grades: [8]
topic: "Thuật toán xử lý danh sách"
keywords: ["lớp 8", "danh sách", "xoay vòng", "modulo"]
lesson: "xoay-vong-danh-sach"
---

## Xoay phải `k` bước

```python
def xoay_phai(ds, k):
    if k < 0:
        raise ValueError("Số bước cần không âm")
    if len(ds) == 0:
        return []

    k %= len(ds)
    if k == 0:
        return ds.copy()
    return ds[-k:] + ds[:-k]


assert xoay_phai([1, 2, 3, 4, 5], 2) == [4, 5, 1, 2, 3]
assert xoay_phai([], 3) == []
assert xoay_phai([1, 2, 3], 4) == [3, 1, 2]
```

- Danh sách rỗng được xử lý trước khi tính modulo.
- `k % n` đưa số bước về khoảng `0..n-1`.
- Khi `k == 0`, trả bản sao để không nhân đôi danh sách bằng lát cắt `[-0:]`.

Ôn [bài Xoay vòng danh sách](/bai-hoc/xoay-vong-danh-sach/).
