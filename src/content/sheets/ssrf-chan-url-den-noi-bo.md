---
title: "Tra nhanh · Chặn SSRF"
summary: "Ôn allowlist, kiểm tra DNS và giới hạn kết nối đi của máy chủ."
grades: [12]
topic: "Phòng vệ máy chủ khi lấy tài nguyên bên ngoài"
keywords: ["lớp 12", "SSRF", "URL", "allowlist", "mạng nội bộ"]
lesson: "ssrf-chan-url-den-noi-bo"
---

## Tra cứu nhanh

- SSRF khiến máy chủ gửi yêu cầu tới đích do người dùng chọn.
- Chỉ cho phép giao thức, host và cổng trong allowlist.
- Phân giải DNS rồi chặn loopback, private, link-local và địa chỉ đặc biệt.
- Kiểm tra lại mọi đích sau chuyển hướng hoặc tắt redirect tự động.
- DNS đổi giữa lúc kiểm tra và kết nối nên cần biện pháp ở lớp mạng.
- Giới hạn outbound để ứng dụng chỉ tới dịch vụ cần thiết.

Ôn [bài học](/bai-hoc/ssrf-chan-url-den-noi-bo/).
