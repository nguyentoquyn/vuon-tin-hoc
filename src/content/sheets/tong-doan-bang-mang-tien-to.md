---
title: "Tra nhanh – Tính tổng đoạn bằng mảng cộng dồn (Prefix Sum)"
summary: "Dùng hiệu hai tổng tiền tố để tính nhanh tổng một đoạn liên tiếp."
grades: [7]
topic: "Thuật toán trên dãy"
keywords: ["lớp 7", "tổng tiền tố", "tổng đoạn", "mảng"]
lesson: "tong-doan-bang-mang-tien-to"
---

## Công thức

Với chỉ số 0-based và đoạn gồm cả `trai` lẫn `phai`:

```text
prefix[0] = 0
prefix[i + 1] = prefix[i] + ds[i]
tổng ds[trai..phai] = prefix[phai + 1] - prefix[trai]
```

Tạo `prefix` tốn `O(n)`. Mỗi truy vấn tổng đoạn tốn `O(1)`, đổi lại cần lưu thêm `O(n)` số.

Ôn [bài Tổng đoạn bằng tổng tiền tố](/bai-hoc/tong-doan-bang-mang-tien-to/).
