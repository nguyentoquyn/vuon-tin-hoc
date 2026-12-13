---
title: "Đọc cấu hình từ biến môi trường Python"
summary: "Tách lựa chọn chạy chương trình khỏi mã nguồn bằng biến môi trường."
grades: [10]
topic: "Cấu hình và bí mật trong chương trình"
keywords: ["lớp 10", "Python", "biến môi trường", "cấu hình"]
---

## Sau bài này

- Đọc một lựa chọn cấu hình bằng `os.getenv`.
- Đặt giá trị mặc định khi biến chưa được cung cấp.
- Không ghi mật khẩu hoặc token thật vào mã nguồn.

## Mỗi môi trường có lựa chọn riêng

Biến môi trường là cặp tên–giá trị mà hệ điều hành đưa cho chương trình khi chạy. Chúng hữu ích để chọn chế độ demo hoặc kiểm thử mà không phải sửa mã. Dùng `os.getenv` để đọc biến và chọn giá trị mặc định an toàn:

```python
import os

che_do = os.getenv("APP_MODE", "demo")
if che_do not in {"demo", "test"}:
    raise ValueError("Chế độ chạy không hợp lệ")
print(f"Đang chạy chế độ {che_do}")
```

Không đặt secret vào mã nguồn hoặc đưa tệp cấu hình có mật khẩu lên kho công khai. Biến môi trường cũng có thể bị lộ qua log hoặc cấu hình máy; cần giới hạn quyền và dùng hướng dẫn của tổ chức.

## Tự luyện

Nếu `APP_MODE` chưa được đặt, giá trị nào được dùng trong ví dụ?

### Đáp án gợi ý

`demo`, vì đó là giá trị mặc định truyền vào `os.getenv`.
