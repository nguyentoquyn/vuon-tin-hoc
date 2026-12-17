---
title: "Tra nhanh – Không để bí mật trong mã nguồn"
summary: "Tách khóa và mật khẩu khỏi mã, bỏ cấu hình riêng khỏi Git và thu hồi khóa nếu đã lộ."
grades: [12]
topic: "An toàn phần mềm: quản lý bí mật"
keywords: ["lớp 12", "API key", "biến môi trường", "Git", "bí mật"]
lesson: "giu-bi-mat-trong-ma-nguon"
---

## Checklist dự án

- Không ghi mật khẩu hoặc khóa thật trong mã, ảnh chụp hay log.
- Đọc cấu hình riêng từ biến môi trường hoặc kho bí mật.
- Thêm tệp như .env vào .gitignore; không gửi tệp đó công khai.
- Biến môi trường tách cấu hình, không tự mã hóa giá trị.
- Nếu khóa đã commit: thu hồi/đổi khóa ngay, kiểm tra lịch sử và nơi đã chia sẻ.
- Xóa dòng trong commit mới không xóa bí mật khỏi lịch sử cũ.

Ôn [bài Giữ bí mật ngoài mã nguồn](/bai-hoc/giu-bi-mat-trong-ma-nguon/).
