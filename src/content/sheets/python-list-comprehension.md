---
title: "Tra nhanh – Python – Tạo danh sách bằng list comprehension"
summary: "Tạo danh sách mới bằng phép biến đổi ngắn và điều kiện lọc."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "list comprehension", "lọc"]
lesson: "python-list-comprehension"
---

## Mẫu

```python
ket_qua = [bieu_thuc for phan_tu in du_lieu]
loc = [bieu_thuc for phan_tu in du_lieu if dieu_kien]
```

Ví dụ: `[n * n for n in range(1, 5)]` → `[1, 4, 9, 16]`.

- Đọc: với mỗi phần tử, nếu có `if` thì lọc trước, rồi tính biểu thức và thêm kết quả.
- `range(a, b)` không gồm `b`.
- Dùng khi biến đổi ngắn, dễ đọc; vòng lặp thường tốt hơn cho nhiều bước hoặc nhiều nhánh.

Xem [bài List comprehension](/bai-hoc/python-list-comprehension/).

