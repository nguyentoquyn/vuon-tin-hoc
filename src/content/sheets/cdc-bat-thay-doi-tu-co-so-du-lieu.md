---
title: "Tra nhanh – CDC bắt thay đổi cơ sở dữ liệu"
summary: "Ôn đồng bộ tăng dần, vị trí log và xử lý bản ghi phát lại."
grades: [12]
topic: "Đồng bộ dữ liệu tăng dần"
keywords: ["lớp 12", "CDC", "change data capture", "log"]
lesson: "cdc-bat-thay-doi-tu-co-so-du-lieu"
---

## Tra cứu nhanh

- CDC ghi nhận thao tác chèn, sửa và xóa trên dữ liệu nguồn.
- Đọc log giao dịch hoặc bảng thay đổi thay vì quét toàn bảng mỗi lượt.
- Khởi tạo cần ảnh chụp nhất quán với vị trí log tiếp tục.
- Mỗi thay đổi cần khóa, loại thao tác và vị trí theo dõi.
- Gửi lại sau lỗi có thể tạo bản ghi trùng ở hệ đích.
- Lưu tiến độ và áp dụng idempotent để xử lý phát lại an toàn.

Ôn [bài học](/bai-hoc/cdc-bat-thay-doi-tu-co-so-du-lieu/).
