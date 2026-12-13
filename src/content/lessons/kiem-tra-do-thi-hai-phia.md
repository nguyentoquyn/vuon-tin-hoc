---
title: "Kiểm tra đồ thị có thể tô bằng hai màu"
summary: "Dùng BFS để xác định hai đầu mỗi cạnh có thể nhận màu khác nhau hay không."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đồ thị và thuật toán duyệt"
keywords: ["lớp 12", "đồ thị hai phía", "BFS", "tô màu", "Python"]
---

## Sau bài này

- Diễn giải đồ thị hai phía bằng cách tô hai màu.
- Dùng BFS để tô các đỉnh kề màu đối diện.
- Xử lý đồ thị có nhiều thành phần liên thông.

## Hai màu cho hai đầu cạnh

Với **đồ thị vô hướng**, đồ thị **hai phía** có thể chia đỉnh thành hai nhóm sao cho mọi cạnh nối hai nhóm khác nhau. Tương đương, ta tô mỗi đỉnh một trong hai màu và yêu cầu hai đỉnh kề nhau luôn khác màu.

```python
from collections import deque

def la_do_thi_hai_phia(do_thi):
    mau = {u: None for u in do_thi}
    for bat_dau in do_thi:
        if mau[bat_dau] is not None:
            continue
        mau[bat_dau] = 0
        hang_doi = deque([bat_dau])
        while hang_doi:
            u = hang_doi.popleft()
            for v in do_thi[u]:
                if mau[v] is None:
                    mau[v] = 1 - mau[u]
                    hang_doi.append(v)
                elif mau[v] == mau[u]:
                    return False
    return True


assert la_do_thi_hai_phia({0: [1, 3], 1: [0, 2], 2: [1, 3], 3: [2, 0]})
assert not la_do_thi_hai_phia({0: [1, 2], 1: [0, 2], 2: [0, 1]})
```

Đồ thị tam giác không thể tô hai màu vì khi đi quanh chu trình lẻ, đỉnh cuối buộc phải khác màu với đỉnh đầu dù chúng kề nhau. BFS xét mỗi đỉnh và cạnh số lần hằng định, nên thời gian là `O(V + E)` với danh sách kề.

## Tự kiểm tra

1. Một đỉnh không có cạnh có thể tô màu nào?
2. Vì sao cần bắt đầu BFS lại nếu còn đỉnh chưa tô?
3. Đồ thị hai phía có thể chứa chu trình độ dài lẻ không?

### Đáp án gợi ý

1. Bất kỳ màu nào, vì không có hàng xóm.
2. Đồ thị có thể gồm nhiều thành phần rời nhau.
3. Không; chu trình lẻ làm hai màu phải lặp không nhất quán.
