---
title: "Tra nhanh – Sắp xếp theo khóa"
summary: "Chọn trường sắp xếp bằng key và hiểu khác nhau giữa sorted với sort."
grades: [10]
topic: "Lập trình cơ bản bằng ngôn ngữ bậc cao"
keywords: ["lớp 10", "Python", "sorted", "key", "sắp xếp"]
lesson: "sap-xep-theo-khoa-python"
---

## Mẫu nhanh

```python
moi = sorted(ds, key=lambda ban_ghi: ban_ghi[1])
ds.sort(key=lambda ban_ghi: ban_ghi[1], reverse=True)
```

- `key` là hàm nhận một phần tử và trả khóa để so sánh.
- Mặc định tăng dần; `reverse=True` cho giảm dần.
- `sorted(ds)` tạo danh sách mới; `ds.sort()` sửa danh sách tại chỗ và trả `None`.
- Sắp xếp ổn định: các phần tử cùng khóa giữ thứ tự ban đầu.
- Khóa nhiều tiêu chí: trả về tuple, ví dụ `(diem, ten)`.

Xem [bài Sắp xếp theo khóa trong Python](/bai-hoc/sap-xep-theo-khoa-python/).

