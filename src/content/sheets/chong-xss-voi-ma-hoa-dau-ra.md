---
title: "Tra nhanh – Phòng vệ XSS"
summary: "Escape nội dung theo ngữ cảnh và tránh ghép HTML từ dữ liệu người dùng."
grades: [12]
topic: "Bảo mật ứng dụng web"
keywords: ["lớp 12", "XSS", "escape"]
lesson: "chong-xss-voi-ma-hoa-dau-ra"
---

## Phòng vệ

- Dùng template engine có auto-escaping.
- Không ghép HTML/JavaScript trực tiếp từ dữ liệu người dùng.
- Escape theo đúng ngữ cảnh đầu ra.
- Nếu cần HTML, dùng bộ lọc đáng tin cậy; CSP là lớp hỗ trợ.
- XSS khác SQL injection; truy vấn SQL cần tham số hóa.
- Chỉ thực hành trên ứng dụng được phép.

Ôn [bài Ngăn XSS bằng cách hiển thị dữ liệu an toàn](/bai-hoc/chong-xss-voi-ma-hoa-dau-ra/).
