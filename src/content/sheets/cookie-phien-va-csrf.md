---
title: "Tra nhanh – Cookie phiên và CSRF"
summary: "Ghi nhớ vai trò của cookie và các biện pháp giảm nguy cơ yêu cầu giả mạo."
grades: [12]
topic: "Bảo mật ứng dụng web"
keywords: ["lớp 12", "CSRF", "cookie"]
lesson: "cookie-phien-va-csrf"
---

## Thuộc tính

- `Secure`: chỉ gửi cookie qua HTTPS.
- `HttpOnly`: JavaScript phía trang không đọc cookie.
- `SameSite`: hạn chế một số yêu cầu liên trang.
- Token CSRF: máy chủ kiểm tra yêu cầu thay đổi dữ liệu.
- Vẫn cần xác thực quyền và xác nhận thao tác quan trọng.

Không chia sẻ cookie/token thật; chỉ thử trong môi trường được phép.

Ôn [bài Cookie phiên đăng nhập và yêu cầu giả mạo CSRF](/bai-hoc/cookie-phien-va-csrf/).
