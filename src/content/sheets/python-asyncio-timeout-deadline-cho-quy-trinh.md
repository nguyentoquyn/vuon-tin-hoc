---
title: "Tra nhanh – Python – asyncio.timeout: đặt deadline cho cả quy trình"
summary: "Dùng một deadline chung cho nhiều thao tác await."
grades: [10]
topic: "Deadline trong quy trình bất đồng bộ"
keywords: ["lớp 10","Python","asyncio","timeout"]
lesson: "python-asyncio-timeout-deadline-cho-quy-trinh"
---

## Tra nhanh
- asyncio.timeout có từ Python 3.11.
- Context manager bao phủ nhiều lệnh await.
- Thời gian dùng chung, không bắt đầu lại ở mỗi bước.
- Deadline đến sẽ hủy task hiện tại.
- Bắt TimeoutError phía ngoài khối timeout.
- wait_for đặt thời hạn cho một awaitable cụ thể.

Ôn [bài học](/bai-hoc/python-asyncio-timeout-deadline-cho-quy-trinh/).
