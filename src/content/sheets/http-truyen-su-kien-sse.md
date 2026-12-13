---
title: "Tra nhanh về Server-Sent Events"
summary: "Theo dõi dòng dữ liệu, dòng trống và mã để đọc luồng sự kiện."
grades: [12]
topic: "Giao tiếp web thời gian thực"
keywords: ["lớp 12","SSE","EventSource","text/event-stream","Last-Event-ID"]
lesson: "http-truyen-su-kien-sse"
---

## Đọc một khối SSE

- **EventSource** mở luồng nhận sự kiện qua HTTP.
- **text/event-stream** là loại nội dung của phản hồi.
- **event** đặt tên sự kiện để bộ nghe xử lý đúng loại.
- **data** có thể xuất hiện nhiều dòng và được nối bằng xuống dòng.
- **Dòng trống** chốt một khối sự kiện.
- **id và Last-Event-ID** giữ mốc để máy chủ có thể gửi tiếp khi kết nối lại.
- **close()** đóng nguồn sự kiện từ phía máy khách.

Ôn [bài học đầy đủ](/bai-hoc/http-truyen-su-kien-sse/).
