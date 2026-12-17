---
title: "Tra nhanh – Bài toán ba lô 0/1 (0/1 Knapsack)"
summary: "Cập nhật dp theo sức chứa giảm dần để mỗi món chỉ được chọn nhiều nhất một lần."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: đệ quy và quy hoạch động"
keywords: ["lớp 11", "ba lô 0/1", "quy hoạch động", "dp"]
lesson: "balo-0-1-quy-hoach-dong"
---

## Công thức cập nhật

Với món `(w, v)` và sức chứa `c >= w`:

```text
dp[c] = max(dp[c], dp[c - w] + v)
```

- `dp[c]`: giá trị lớn nhất với sức chứa tối đa `c`.
- Lặp `c` từ `W` giảm xuống `w`.
- Duyệt giảm để mỗi món chỉ dùng một lần.
- Thời gian `O(nW)`, bộ nhớ `O(W)`.

Ôn [bài Bài toán ba lô 0/1 bằng quy hoạch động](/bai-hoc/balo-0-1-quy-hoach-dong/).
