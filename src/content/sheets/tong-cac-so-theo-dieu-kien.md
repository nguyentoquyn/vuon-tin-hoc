---
title: "Tra nhanh – Cộng phần tử theo điều kiện"
summary: "Khởi tạo biến tổng rồi chỉ cộng giá trị của phần tử thỏa điều kiện."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "biến tổng", "điều kiện", "duyệt dãy"]
lesson: "tong-cac-so-theo-dieu-kien"
---

## Khung thuật toán

```text
tong ← 0
với mỗi x:
    nếu điều_kiện(x):
        tong ← tong + x
```

- Cộng `x` để tính tổng; cộng `1` để đếm.
- Dãy rỗng cho tổng `0` nếu tổng được khởi tạo bằng 0.
- Xét rõ giá trị biên như `0` khi dùng điều kiện chia hết.
- Thời gian `O(n)`: mỗi phần tử được xem một lần.

Ôn [bài Cộng các giá trị thỏa điều kiện](/bai-hoc/tong-cac-so-theo-dieu-kien/).
