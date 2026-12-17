---
title: "Tra nhanh – Lọc danh sách"
summary: "Duyệt danh sách gốc, kiểm tra điều kiện rồi thêm mục phù hợp vào kết quả mới."
grades: [6]
topic: "Thuật toán và cách biểu diễn"
keywords: ["lớp 6", "lọc", "danh sách", "điều kiện", "Python"]
lesson: "loc-danh-sach-theo-dieu-kien"
---

## Mẫu

```python
ket_qua = []
for x in ds:
    if dieu_kien(x):
        ket_qua.append(x)
```

- Bắt đầu bằng danh sách mới `[]`.
- Duyệt từ trái sang phải để giữ thứ tự.
- Không mục nào phù hợp → kết quả rỗng.
- Chỉ kiểm tra và thêm; danh sách gốc được giữ nguyên.
- Thời gian `O(n)`.

Ôn [bài Lọc danh sách bằng một lượt duyệt](/bai-hoc/loc-danh-sach-theo-dieu-kien/).
