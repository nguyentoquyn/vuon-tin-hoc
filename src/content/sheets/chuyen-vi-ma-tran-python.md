---
title: "Tra nhanh – Chuyển vị ma trận"
summary: "Tạo ma trận mới bằng cách đổi chỉ số hàng r với cột c."
grades: [9]
topic: "Giải bài toán bằng máy tính"
keywords: ["lớp 9", "ma trận", "chuyển vị", "hai chỉ số"]
lesson: "chuyen-vi-ma-tran-python"
---

## Quy tắc

Nếu `mat` có `h` hàng và `w` cột, ma trận chuyển vị có `w` hàng và `h` cột:

```python
mat_chuyen_vi[c][r] = mat[r][c]
```

- Xác nhận mọi hàng có cùng số cột.
- Dùng `for c in range(w)` rồi `for r in range(h)` để tạo kết quả.
- Thời gian và bộ nhớ kết quả: `O(h × w)`.
- Chuyển vị không phải xoay 90 độ.

Ôn [bài Chuyển vị ma trận](/bai-hoc/chuyen-vi-ma-tran-python/).
