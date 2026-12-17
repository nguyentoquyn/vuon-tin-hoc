---
title: "Tra nhanh – Token bucket"
summary: "Điều tiết yêu cầu bằng token, dung lượng tối đa và tốc độ nạp."
grades: [12]
topic: "Điều tiết lưu lượng API"
keywords: ["lớp 12", "token bucket", "rate limit"]
lesson: "gioi-han-toc-do-token-bucket"
---

## Quy tắc

- Bucket có sức chứa tối đa `B`.
- Nạp đều `r` token mỗi giây, không vượt `B`.
- Mỗi yêu cầu dùng một token.
- Đầy token cho burst; tốc độ nạp khống chế dài hạn.
- Hết token: từ chối hoặc yêu cầu chờ.

Ôn [bài Giới hạn tốc độ yêu cầu bằng token bucket](/bai-hoc/gioi-han-toc-do-token-bucket/).
