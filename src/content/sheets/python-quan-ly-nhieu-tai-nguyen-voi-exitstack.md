---
title: "Tra nhanh – Python – Quản lý số lượng tài nguyên thay đổi bằng ExitStack"
summary: "Đăng ký tài nguyên lúc chạy và đóng những tài nguyên đã mở khi thoát khối."
grades: [11]
topic: "Vòng đời tài nguyên trong Python"
keywords: ["lớp 11", "ExitStack", "contextlib", "context manager", "tệp"]
lesson: "python-quan-ly-nhieu-tai-nguyen-voi-exitstack"
---

## Tra nhanh

- Dùng `with ExitStack() as stack`.
- Đăng ký mỗi context manager qua `stack.enter_context(...)`.
- Giữ thao tác dùng tài nguyên trong khối `with`.
- Khi rời khối, các bước dọn chạy theo thứ tự đăng ký ngược.
- Nếu bước sau có lỗi, các bước dọn đã đăng ký vẫn được gọi.
- Giữ kết quả đã đọc khi cần dùng dữ liệu sau khi đóng tài nguyên.

Ôn [bài học](/bai-hoc/python-quan-ly-nhieu-tai-nguyen-voi-exitstack/).
