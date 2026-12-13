---
title: "Tra nhanh về heartbeat"
summary: "Tính thời gian từ nhịp hợp lệ cuối và diễn giải việc hết hạn chờ."
grades: [10]
topic: "Giám sát kết nối mạng"
keywords: ["lớp 10","heartbeat","timeout","nhịp xác nhận","trạng thái kết nối"]
lesson: "heartbeat-theo-doi-ket-noi"
---

## Đọc dấu hiệu theo thời gian

- **Heartbeat** là thông điệp xác nhận gửi theo chu kỳ.
- **Chu kỳ** xác định nhịp gửi dự kiến.
- **Hạn chờ** là ngưỡng bên nhận dùng khi chưa có nhịp mới.
- **Mốc nhận cuối** cập nhật khi nhận được thông điệp hợp lệ.
- **Hết hạn** khi thời gian kể từ mốc nhận cuối đạt hoặc vượt ngưỡng.
- **Xác nhận mới** cập nhật trạng thái và bắt đầu một lần tính mới.

Ôn [bài học đầy đủ](/bai-hoc/heartbeat-theo-doi-ket-noi/).
