---
title: "Tra nhanh – Idempotency cho API"
summary: "Dùng khóa yêu cầu để tránh tạo tác dụng phụ trùng khi thử lại."
grades: [12]
topic: "Thiết kế API đáng tin cậy"
keywords: ["lớp 12", "API", "idempotency", "retry"]
lesson: "api-tinh-lap-idempotency"
---

## Khi phản hồi bị mất

- Máy chủ có thể đã xử lý dù khách chưa nhận phản hồi.
- Tạo khóa duy nhất cho một thao tác logic.
- Lưu khóa và kết quả phía máy chủ theo cách an toàn.
- Gửi lại cùng khóa để nhận lại kết quả cũ.
- Không tái sử dụng khóa cho nội dung giao dịch khác.

Ôn [bài Thử lại API an toàn bằng tính lặp idempotency](/bai-hoc/api-tinh-lap-idempotency/).
