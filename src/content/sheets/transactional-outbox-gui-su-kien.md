---
title: "Tra nhanh – Transactional outbox"
summary: "Ôn giao dịch ghi sự kiện và relay gửi lại an toàn."
grades: [12]
topic: "Gửi thông điệp nhất quán với giao dịch"
keywords: ["lớp 12", "transactional outbox", "event", "idempotent"]
lesson: "transactional-outbox-gui-su-kien"
---

## Tra cứu nhanh

- Ghi nghiệp vụ và sự kiện outbox trong cùng transaction.
- Relay riêng đọc các sự kiện chờ và gửi tới broker.
- Lưu trạng thái gửi để tiến trình tiếp tục sau lỗi.
- Lỗi sau khi gửi nhưng trước khi đánh dấu có thể tạo bản phát lại.
- Mỗi sự kiện cần mã ổn định để nhận diện lần gửi trùng.
- Bên tiêu thụ nên xử lý idempotent; outbox không bảo đảm exactly-once toàn hệ.

Ôn [bài học](/bai-hoc/transactional-outbox-gui-su-kien/).
