---
title: "Tô màu đồ thị bằng quay lui"
summary: "Gán màu từng đỉnh và lùi lại khi một lựa chọn xung đột với đỉnh kề."
grades: [11]
topic: "Thuật toán quay lui trên đồ thị"
keywords: ["lớp 11", "tô màu đồ thị", "quay lui", "đồ thị"]
---

## Sau bài này

- Mô hình hóa quy tắc xung đột thành các cạnh của đồ thị.
- Thử màu cho từng đỉnh và quay lui khi màu trùng đỉnh kề.
- Nhận biết số trường hợp có thể tăng theo hàm mũ.

## Lựa chọn, kiểm tra, quay lại

Bài toán tô màu hỏi có thể gán tối đa `k` màu cho đỉnh sao cho hai đỉnh có cạnh nối không dùng cùng màu hay không. Ví dụ, nếu hai hoạt động không thể diễn ra cùng phòng thì nối chúng bằng cạnh; màu biểu diễn phòng. Mã bên dưới giả định danh sách kề biểu diễn đồ thị vô hướng đơn, không có khuyên tự nối.

```python
def to_mau(ke, so_mau):
    mau = [-1] * len(ke)

    def thu_dinh(u):
        if u == len(ke):
            return True
        mau_cam = {mau[v] for v in ke[u] if mau[v] != -1}
        for c in range(so_mau):
            if c not in mau_cam:
                mau[u] = c
                if thu_dinh(u + 1):
                    return True
                mau[u] = -1
        return False

    return mau if thu_dinh(0) else None


tam_giac = [[1, 2], [0, 2], [0, 1]]
assert to_mau(tam_giac, 3) is not None
assert to_mau(tam_giac, 2) is None
```

Trong tam giác, mỗi đỉnh kề hai đỉnh kia nên cần ba màu. Quay lui thử một lựa chọn, đi tiếp nếu hợp lệ, và gỡ lựa chọn khi bế tắc. Cách đơn giản này có thể thử tới `k^V` tổ hợp, nên chỉ phù hợp đồ thị nhỏ; thứ tự đỉnh tốt có thể giảm số nhánh phải thử.

## Tự luyện

Một đồ thị chỉ có hai đỉnh nối với nhau. Số màu nhỏ nhất cần dùng là bao nhiêu?

### Đáp án gợi ý

Hai màu: hai đỉnh có cạnh nên phải khác màu.
