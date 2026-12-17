---
title: "Tra nhanh – Python – contextvars: cách ly trạng thái theo task"
summary: "Giữ thông tin riêng theo tác vụ bất đồng bộ."
grades: [10]
topic: "Ngữ cảnh cục bộ trong chương trình bất đồng bộ"
keywords: ["lớp 10","Python","contextvars"]
lesson: "python-contextvars-cach-ly-trang-thai-moi-task"
---

## Tra nhanh
- Khai báo ContextVar ở cấp module.
- set(value) đặt giá trị trong ngữ cảnh hiện tại.
- get() đọc giá trị của ngữ cảnh hiện tại.
- asyncio truyền ngữ cảnh riêng cho task.
- Dùng token với reset(token) để khôi phục giá trị cũ.
- Hữu ích cho mã truy vết; đầu vào rõ ràng vẫn có thể truyền tham số.

Ôn [bài học](/bai-hoc/python-contextvars-cach-ly-trang-thai-moi-task/).
