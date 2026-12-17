---
title: "Tra nhanh – Python – Giới hạn số tác vụ I/O đang chạy bằng asyncio.Semaphore"
summary: "Chia một bộ lượt chung cho những tác vụ cùng dùng một tài nguyên."
grades: [12]
topic: "Điều phối đồng thời trong Python"
keywords: ["lớp 12", "asyncio", "Semaphore", "async with", "giới hạn đồng thời"]
lesson: "python-gioi-han-tac-vu-io-bang-semaphore"
---

## Tra nhanh

- Tạo một `asyncio.Semaphore` với số lượt dương phù hợp.
- Dùng chung đối tượng này cho nhóm tác vụ.
- Đặt thao tác cần bảo vệ trong `async with`.
- Khi hết lượt, tác vụ chờ và nhường vòng sự kiện.
- Khối `async with` trả lượt khi thoát.
- Kiểm tra số tác vụ đang ở trong vùng hạn chế nếu cần đo giới hạn.

Ôn [bài học](/bai-hoc/python-gioi-han-tac-vu-io-bang-semaphore/).
