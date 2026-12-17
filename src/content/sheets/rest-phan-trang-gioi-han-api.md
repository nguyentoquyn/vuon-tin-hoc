---
title: "Tra nhanh – Phân trang API"
summary: "Đọc từng phần dữ liệu và tuân thủ giới hạn tốc độ của dịch vụ."
grades: [12]
topic: "Thiết kế và vận hành API web"
keywords: ["lớp 12", "API", "cursor", "rate limit"]
lesson: "rest-phan-trang-gioi-han-api"
---

## Nhớ nhanh

- `limit`: số mục tối đa trong một phản hồi.
- `next_cursor`: dấu để yêu cầu phần tiếp theo.
- Con trỏ thường ổn định hơn số trang khi dữ liệu thay đổi.
- `429 Too Many Requests`: dịch vụ đang giới hạn yêu cầu.
- Đọc tài liệu và chờ hợp lý trước khi thử lại.

Ôn [bài Phân trang và giới hạn yêu cầu cho API](/bai-hoc/rest-phan-trang-gioi-han-api/).
