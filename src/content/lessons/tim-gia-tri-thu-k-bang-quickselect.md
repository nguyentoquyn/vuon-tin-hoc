---
title: "Tìm giá trị thứ k bằng phân hoạch Quickselect"
summary: "Chọn phía chứa thứ hạng cần tìm và xử lý nhóm phần tử bằng chốt trong một bước."
grades: [11]
topic: "Thuật toán chọn theo thứ hạng"
keywords: ["lớp 11", "Quickselect", "phân hoạch", "thứ hạng", "Python"]
---

## Mục tiêu

- Chia dãy thành nhóm nhỏ hơn, bằng và lớn hơn chốt.
- Tính vị trí thứ k mới sau khi bỏ những nhóm đứng trước.
- Giải thích cách chọn ngẫu nhiên ảnh hưởng đến thời gian kỳ vọng.

## Giải thích

Xét thứ hạng `k` bắt đầu từ 1 trong dãy đã sắp tăng, tính đủ các lần lặp. Chọn một chốt và chia thành ba nhóm. Nếu `k` nằm trong nhóm nhỏ hơn, tiếp tục với nhóm đó và giữ `k`. Nếu `k` rơi vào nhóm bằng, chốt là đáp án. Khi vào nhóm lớn hơn, trừ kích thước cả hai nhóm đứng trước khỏi `k`.

Với chốt chọn đều ngẫu nhiên từ các phần tử còn lại, thời gian kỳ vọng là `O(n)` vì chỉ xử lý tiếp một nhóm. Những lần chia lệch liên tục vẫn có thể khiến thời gian lên `O(n²)`.

## Ví dụ

Dãy `[13, 4, 9, 4, 2, 11]` với chốt 9 cho nhóm nhỏ `[4, 4, 2]`, nhóm bằng `[9]` và nhóm lớn `[13, 11]`. Thứ hạng 4 nằm ngay ở nhóm bằng. Thứ hạng 6 chuyển thành thứ hạng `6 − 4 = 2` trong nhóm lớn.

```python
from random import choice

def chon_thu_k(day, k):
    if not 1 <= k <= len(day):
        raise ValueError("Thứ hạng nằm ngoài dãy")
    while True:
        chot = choice(day)
        nho = [x for x in day if x < chot]
        bang = [x for x in day if x == chot]
        lon = [x for x in day if x > chot]
        if k <= len(nho):
            day = nho
        elif k <= len(nho) + len(bang):
            return chot
        else:
            k -= len(nho) + len(bang)
            day = lon
```

## Luyện tập

1. Với ví dụ trên, `k = 3` tới nhóm nào và giá trị cuối cùng là gì?
2. Nếu chốt bằng cả sáu phần tử, hàm xử lý thế nào?

## Đáp án gợi ý

1. Giữ `k = 3` trong nhóm `[4, 4, 2]`. Xếp nhóm đó thành `[2, 4, 4]` cho giá trị thứ 3 là `4`.
2. Nhóm bằng chứa cả sáu giá trị. Mọi k hợp lệ đều rơi vào nhóm này, nên hàm trả chốt ngay.

Xem [cheatsheet của bài](/cheatsheet/tim-gia-tri-thu-k-bang-quickselect/).
