---
title: "Python – Đếm và xếp hàng với Counter, deque"
summary: "Chọn cấu trúc chuẩn phù hợp cho thống kê tần suất và hàng đợi hai đầu."
grades: [10]
topic: "Cấu trúc dữ liệu trong thư viện Python"
keywords: ["lớp 10", "Python", "Counter", "deque", "collections"]
---

## Sau bài này

- Dùng `Counter` để đếm số lần xuất hiện.
- Dùng `deque` để thêm và lấy phần tử ở hai đầu.
- Chọn cấu trúc theo thao tác cần thực hiện.

## Dùng cấu trúc có sẵn

`collections.Counter` là bộ đếm dựa trên từ điển. `deque` (double-ended queue) cho phép thêm/bỏ ở hai đầu hiệu quả, phù hợp hàng đợi FIFO. Không nên lấy đầu danh sách Python bằng `pop(0)` liên tục trên dãy lớn vì các phần tử còn lại phải dịch chuyển.

```python
from collections import Counter, deque

tu = ["mạng", "dữ liệu", "mạng", "Python"]
dem = Counter(tu)
assert dem["mạng"] == 2

cho = deque(["Lan", "Minh"])
cho.append("An")
nguoi_tiep = cho.popleft()
assert nguoi_tiep == "Lan"
```

`Counter` tiện đếm; `deque` tiện lấy người ở đầu hàng. Nếu cần truy cập theo chỉ số ngẫu nhiên, danh sách thường phù hợp hơn.

## Tự luyện

Một chương trình liên tục lấy phần tử đầu hàng và thêm phần tử cuối. Chọn `list` hay `deque`?

### Đáp án gợi ý

`deque`, vì có thao tác `popleft()` và `append()` phù hợp hàng đợi.
