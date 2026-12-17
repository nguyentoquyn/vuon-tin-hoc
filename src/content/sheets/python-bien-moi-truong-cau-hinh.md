---
title: "Tra nhanh – Đọc cấu hình từ biến môi trường Python"
summary: "Đọc cấu hình lúc chạy, đặt mặc định và giữ bí mật ngoài mã nguồn."
grades: [10]
topic: "Cấu hình và bí mật trong chương trình"
keywords: ["lớp 10", "os.getenv", "config"]
lesson: "python-bien-moi-truong-cau-hinh"
---

## Mẫu

```python
import os
che_do = os.getenv("APP_MODE", "demo")
```

- Giá trị biến môi trường thay đổi theo môi trường chạy.
- Tham số thứ hai là mặc định nếu biến chưa tồn tại.
- Kiểm tra giá trị trước khi dùng.
- Không commit token, mật khẩu hoặc secret vào mã nguồn.

Ôn [bài Đọc cấu hình từ biến môi trường Python](/bai-hoc/python-bien-moi-truong-cau-hinh/).
