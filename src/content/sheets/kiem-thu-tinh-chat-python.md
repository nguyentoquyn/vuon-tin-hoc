---
title: "Tra nhanh – Kiểm thử tính chất Python"
summary: "Viết quy tắc đúng cho nhiều đầu vào và để thư viện sinh trường hợp thử."
grades: [11]
topic: "Kiểm thử và chất lượng phần mềm"
keywords: ["lớp 11", "Hypothesis", "property testing"]
lesson: "kiem-thu-tinh-chat-python"
---

## Mẫu

- Chọn tính chất tổng quát, không gắn với một ví dụ.
- `@given(...)` mô tả dữ liệu Hypothesis được phép sinh.
- Dùng `assert` để biểu diễn điều luôn phải đúng.
- Hypothesis có thể thu nhỏ đầu vào làm lỗi.
- Thư viện ngoài: cài trong môi trường ảo và theo hướng dẫn lớp.

Ví dụ: đảo hai lần phải trở lại dãy gốc.

Ôn [bài Kiểm thử tính chất với Hypothesis](/bai-hoc/kiem-thu-tinh-chat-python/).
