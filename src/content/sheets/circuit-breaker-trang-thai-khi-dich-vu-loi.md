---
title: "Tra nhanh – Ba trạng thái circuit breaker"
summary: "Đóng để gửi, mở để giảm tải và nửa mở để thăm dò sau mốc chờ."
grades: [12]
topic: "Ổn định khi gọi dịch vụ phụ thuộc"
keywords: ["lớp 12", "circuit breaker", "đóng", "mở", "half-open"]
lesson: "circuit-breaker-trang-thai-khi-dich-vu-loi"
---

## Tra nhanh

- Ở trạng thái đóng, gửi yêu cầu và ghi kết quả.
- Xác định loại lỗi và ngưỡng làm mạch mở.
- Ở trạng thái mở, trả kết quả dự phòng hoặc chỉ báo chưa sẵn sàng.
- Sau thời gian chờ, cho một số nhỏ lời gọi thăm dò.
- Thăm dò đạt tiêu chí thì đóng mạch.
- Thăm dò thất bại thì mở lại và tính mốc chờ mới.

Ôn [bài học](/bai-hoc/circuit-breaker-trang-thai-khi-dich-vu-loi/).
