---
title: "Decorator bao bọc hàm trong Python"
summary: "Thêm một hành động quanh lời gọi hàm mà không sửa phần xử lý chính."
grades: [10]
topic: "Hàm và công cụ Python nâng cao"
keywords: ["lớp 10", "Python", "decorator", "hàm"]
---

## Sau bài này

- Mô tả decorator nhận một hàm và trả về hàm được bọc.
- Dùng `@ten_decorator` làm cú pháp viết gọn.
- Dùng `functools.wraps` để giữ tên và chú thích hàm gốc.

## Thêm hành vi quanh một hàm

Decorator hữu ích khi muốn ghi thời điểm gọi, kiểm tra quyền hoặc đo thời gian mà không viết lại logic chính. Dấu `@ghi_goi` tương đương cách gán `ham = ghi_goi(ham)`.

```python
from functools import wraps


def ghi_goi(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Đang gọi {func.__name__}")
        return func(*args, **kwargs)
    return wrapper


@ghi_goi
def tong(a, b):
    return a + b


assert tong(2, 3) == 5
```

`wrapper` chuyển tiếp đối số và trả lại kết quả hàm gốc. Decorator phức tạp có thể làm luồng chương trình khó đọc; nên chọn tên rõ và dùng khi hành vi bổ sung thật sự lặp lại.

## Tự luyện

Nếu wrapper không `return func(*args, **kwargs)`, điều gì có thể xảy ra với lời gọi `tong(2, 3)`?

### Đáp án gợi ý

Hàm gốc vẫn chạy, nhưng giá trị `5` không được trả ra ngoài; kết quả của decorator thường trở thành `None`.
