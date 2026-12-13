---
title: "Kiểm thử tổ hợp của ba điều kiện logic"
summary: "Liệt kê tám tổ hợp đúng/sai để phát hiện nhánh bị bỏ sót trong một quyết định."
grades: [8]
topic: "Kiểm thử điều kiện logic"
keywords: ["lớp 8", "điều kiện", "AND", "NOT", "kiểm thử", "bảng chân trị"]
---

## Sau bài này

- Tạo bảng các tổ hợp của ba điều kiện đúng/sai.
- Tính kết quả biểu thức bằng AND và NOT.
- Giải thích vì sao số trường hợp tăng theo lũy thừa của 2.

## Một quyết định có ba điều kiện

Một nhân vật chỉ được bắt đầu thử thách khi pin đủ, có người hướng dẫn và chưa hết giờ. Gọi ba điều kiện là `pin_du`, `co_huong_dan`, `het_gio`; biểu thức là:

```python
duoc_bat_dau = pin_du and co_huong_dan and not het_gio
```

Mỗi điều kiện có hai giá trị. Với ba điều kiện có `2 × 2 × 2 = 8` tổ hợp:

| Pin đủ | Có hướng dẫn | Hết giờ | Được bắt đầu |
| --- | --- | --- | --- |
| Sai | Sai | Sai | Sai |
| Sai | Sai | Đúng | Sai |
| Sai | Đúng | Sai | Sai |
| Sai | Đúng | Đúng | Sai |
| Đúng | Sai | Sai | Sai |
| Đúng | Sai | Đúng | Sai |
| Đúng | Đúng | Sai | Đúng |
| Đúng | Đúng | Đúng | Sai |

Để quyết định được bật, cả pin và hướng dẫn phải đúng, đồng thời `het_gio` phải sai.

## Sinh ca thử có hệ thống

```python
from itertools import product

def duoc_bat_dau(pin_du, co_huong_dan, het_gio):
    return pin_du and co_huong_dan and not het_gio


ca_thu = list(product([False, True], repeat=3))
assert len(ca_thu) == 8
assert sum(duoc_bat_dau(*ca) for ca in ca_thu) == 1
```

Với `n` điều kiện Boolean, có `2**n` tổ hợp. Bài lớn có thể cần chọn ca đại diện, nhưng bảng đầy đủ giúp hiểu trường hợp nào còn thiếu.

## Tự kiểm tra

Một hoạt động yêu cầu `da_dang_nhap and co_theo_doi and not da_bi_chan`.

1. Trường hợp nào làm hoạt động được phép?
2. Có bao nhiêu tổ hợp khi kiểm tra ba điều kiện?
3. Nếu chỉ thử cả ba đều đúng, nhánh nào có thể bị bỏ sót?

### Đáp án gợi ý

1. Đã đăng nhập, có thể theo dõi và chưa bị chặn.
2. Tám tổ hợp.
3. Các trường hợp thiếu một điều kiện, hoặc điều kiện chặn đúng.
