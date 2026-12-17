---
title: "Tra nhanh – Type hints trong Python"
summary: "Ghi kiểu dự kiến của tham số và kết quả để làm rõ hợp đồng của hàm."
grades: [10]
topic: "Lập trình cơ bản"
keywords: ["lớp 10", "type hints", "Python", "hàm"]
lesson: "ghi-chu-kieu-du-lieu-python"
---

## Cú pháp

```python
def tinh_tong(a: int, b: int) -> int:
    return a + b
```

- `a: int`: kiểu dự kiến của tham số.
- `-> int`: kiểu dự kiến của kết quả.
- Type hint giúp đọc code và hỗ trợ công cụ; không tự kiểm tra dữ liệu lúc chạy.
- Kiểm tra điều kiện thực tế bằng lệnh `if` và báo lỗi phù hợp.

Ôn [bài Ghi chú kiểu dữ liệu](/bai-hoc/ghi-chu-kieu-du-lieu-python/).
