---
title: "Tính tổng đoạn bằng mảng cộng dồn (Prefix Sum)"
summary: "Lưu tổng tích lũy để trả lời nhanh nhiều truy vấn tổng đoạn liên tiếp."
grades: [7]
topic: "Thuật toán trên dãy"
keywords: ["lớp 7", "tổng tiền tố", "tổng đoạn", "mảng", "truy vấn"]
---

## Sau bài này

- Tạo được dãy tổng tiền tố từ một dãy số.
- Tính tổng trên một đoạn chỉ số liên tiếp bằng một phép trừ.
- Xác định rõ chỉ số đầu và cuối của đoạn cần lấy.

## Tính một lần, hỏi nhiều lần

Với dãy `[4, 2, 7, 1, 3]`, ta lưu tổng của mọi phần tử từ đầu dãy đến trước mỗi vị trí:

| Vị trí | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Tổng tiền tố | 0 | 4 | 6 | 13 | 14 | 17 |

Ô số `i` bằng tổng `i` phần tử đầu tiên. Vì thế tổng từ chỉ số `trai` đến `phai`, gồm cả hai đầu, là `prefix[phai + 1] - prefix[trai]`.

```python
def tao_tien_to(ds):
    prefix = [0]
    for x in ds:
        prefix.append(prefix[-1] + x)
    return prefix


def tong_doan(prefix, trai, phai):
    if trai < 0 or phai < trai or phai + 1 >= len(prefix):
        raise IndexError("Chỉ số đoạn không hợp lệ")
    return prefix[phai + 1] - prefix[trai]


ds = [4, 2, 7, 1, 3]
prefix = tao_tien_to(ds)
assert prefix == [0, 4, 6, 13, 14, 17]
assert tong_doan(prefix, 1, 3) == 10
```

Đoạn chỉ số `1–3` chứa `2 + 7 + 1 = 10`. Tạo tổng tiền tố tốn `O(n)` thời gian; mỗi truy vấn sau đó chỉ tốn `O(1)`. Cách này có ích khi hỏi nhiều đoạn trên cùng một dãy.

## Tự kiểm tra

1. Tổng tiền tố ở vị trí 4 trong bảng là tổng của mấy phần tử?
2. Tính tổng đoạn chỉ số `2–4`.
3. Nếu chỉ hỏi một lần, có thể duyệt trực tiếp đoạn; tiền tố hữu ích nhất khi nào?

### Đáp án gợi ý

1. Bốn phần tử đầu tiên, ở chỉ số `0–3`.
2. `7 + 1 + 3 = 11`.
3. Khi cần trả lời nhiều truy vấn tổng trên cùng một dãy.
