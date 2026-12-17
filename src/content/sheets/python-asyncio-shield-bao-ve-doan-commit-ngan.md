---
title: "Tra nhanh – Python – asyncio.shield: chặn hủy lan tới tác vụ con"
summary: "Bảo vệ awaitable con khỏi hủy truyền từ caller."
grades: [10]
topic: "Hủy tác vụ và tác vụ con trong asyncio"
keywords: ["lớp 10","Python","asyncio.shield"]
lesson: "python-asyncio-shield-bao-ve-doan-commit-ngan"
---

## Tra nhanh
- shield ngăn hủy từ caller truyền vào awaitable con.
- Caller vẫn nhận CancelledError.
- Tác vụ con vẫn có thể tự lỗi hoặc bị hủy từ nguồn khác.
- Giữ tham chiếu mạnh đến task tiếp tục chạy.
- Thu nhận kết quả và lỗi của task được shield.
- Không dùng shield để bỏ qua shutdown hoặc tạo task mồ côi.

Ôn [bài học](/bai-hoc/python-asyncio-shield-bao-ve-doan-commit-ngan/).
