---
title: "Tra nhanh – Timeout và hủy tác vụ bất đồng bộ trong Python"
summary: "Giới hạn thời gian chờ, xử lý hủy và giải phóng tài nguyên."
grades: [11]
topic: "Lập trình bất đồng bộ trong Python"
keywords: ["lớp 11", "asyncio", "timeout", "cancel"]
lesson: "python-async-timeout-cancel"
---

## Checklist

- Dùng `asyncio.wait_for(coro, timeout=...)`.
- Timeout có thể hủy coroutine đang chờ.
- Dọn kết nối/tài nguyên trong `finally`.
- Không nuốt tín hiệu `CancelledError` tùy tiện.
- Chọn ngưỡng theo yêu cầu dịch vụ.

Ôn [bài Timeout và hủy tác vụ bất đồng bộ trong Python](/bai-hoc/python-async-timeout-cancel/).
