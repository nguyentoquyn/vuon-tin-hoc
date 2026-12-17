---
title: "Tra nhanh – HTTP request smuggling – Khi proxy và máy chủ hiểu khác nhau về yêu cầu"
summary: "Ôn parser lệch ranh giới và cách cấu hình phòng vệ."
grades: [12]
topic: "Đồng bộ phân tích HTTP qua proxy"
keywords: ["lớp 12", "HTTP", "proxy", "request smuggling"]
lesson: "http-request-smuggling-lech-parser"
---

## Tra cứu nhanh

- Proxy và backend có thể diễn giải header HTTP khác nhau.
- Mỗi tầng có thể chia luồng byte tại ranh giới yêu cầu khác nhau.
- Content-Length và Transfer-Encoding mâu thuẫn là framing đáng ngờ.
- Từ chối thông điệp mơ hồ thay vì tự suy đoán cách đọc.
- Chuẩn hóa yêu cầu tại proxy và dùng parser tương thích ở backend.
- Chỉ kiểm thử trong môi trường được phép, không trên dịch vụ thật.

Ôn [bài học](/bai-hoc/http-request-smuggling-lech-parser/).
