---
title: "Tra nhanh – Sparse Table tìm giá trị nhỏ nhất trên đoạn"
summary: "Dùng bảng lũy thừa hai cho min/max trên dãy không đổi."
grades: [11]
topic: "Cấu trúc dữ liệu truy vấn đoạn"
keywords: ["lớp 11", "sparse table", "RMQ"]
lesson: "sparse-table-truy-van-tinh"
---

## Công thức

- `st[k][i]`: kết quả trên đoạn dài `2^k` từ `i`.
- Mỗi tầng ghép hai nửa của tầng trước.
- Với truy vấn `[L,R]`, chọn `k=floor(log2(length))`.
- Lấy min của đoạn độ dài `2^k` ở hai đầu.
- Dãy tĩnh; cập nhật nhiều thì dùng cấu trúc khác.

Ôn [bài Sparse table cho truy vấn cực tiểu trên dãy tĩnh](/bai-hoc/sparse-table-truy-van-tinh/).
