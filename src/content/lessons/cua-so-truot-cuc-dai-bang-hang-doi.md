---
title: "Tìm giá trị lớn nhất trong mọi cửa sổ bằng deque"
summary: "Duy trì các ứng viên lớn nhất khi cửa sổ trượt dọc theo dãy."
grades: [11]
topic: "Tối ưu thuật toán trên dãy"
keywords: ["lớp 11", "deque", "cửa sổ trượt", "cực đại"]
---

## Sau bài này

- Tìm giá trị lớn nhất trong mỗi đoạn liên tiếp độ dài `k`.
- Loại chỉ số đã ra khỏi cửa sổ và ứng viên chắc chắn nhỏ hơn.
- Giải thích vì sao mỗi phần tử chỉ vào/ra deque một lần.

## Giữ các ứng viên còn có ích

Với dãy `[2, 1, 4, 3, 5]` và cửa sổ dài 3, các cực đại lần lượt là `4, 4, 5`. Nếu mỗi cửa sổ quét lại từ đầu, có thể tốn `O(nk)`. Deque giữ chỉ số có giá trị giảm dần; đầu deque là ứng viên lớn nhất.

```python
from collections import deque


def cuc_dai_cua_so(ds, k):
    if not 1 <= k <= len(ds):
        raise ValueError("k phải nằm trong 1..len(ds)")
    hang = deque()
    ket_qua = []
    for i, gia_tri in enumerate(ds):
        while hang and hang[0] <= i - k:
            hang.popleft()
        while hang and ds[hang[-1]] <= gia_tri:
            hang.pop()
        hang.append(i)
        if i >= k - 1:
            ket_qua.append(ds[hang[0]])
    return ket_qua
```

Khi giá trị mới lớn hơn hoặc bằng ứng viên ở cuối, ứng viên cũ sẽ không thể là cực đại của cửa sổ sau này nữa. Mỗi chỉ số chỉ được thêm rồi bỏ tối đa một lần, nên tổng thời gian `O(n)`. Dùng `<=` sẽ giữ chỉ số mới hơn khi giá trị bằng nhau; kết quả cực đại không đổi.

## Tự luyện

Với `[1, 5, 2, 4]` và `k=2`, các cực đại theo từng cửa sổ là gì?

### Đáp án gợi ý

`5, 5, 4` ứng với `[1,5]`, `[5,2]`, `[2,4]`.
