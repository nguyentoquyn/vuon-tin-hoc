---
title: "Tra nhanh – Event loop trong JavaScript – Thứ tự chạy task và microtask"
summary: "Theo dõi thứ tự thực thi callback trong trình duyệt."
grades: [10]
topic: "Hàng đợi sự kiện của JavaScript trong trình duyệt"
keywords: ["lớp 10","JavaScript","event loop","microtask"]
lesson: "javascript-event-loop-task-va-microtask"
---

## Tra nhanh
- Mã đồng bộ chạy trước khi ngăn xếp trống.
- Promise.then thêm callback vào hàng microtask.
- Microtask chạy trước task tiếp theo.
- Timer 0 ms vẫn là task, không chạy tức thì.
- Microtask mới có thể được thêm khi đang xử lý microtask.
- Vòng lặp bận có thể trì hoãn sự kiện và vẽ giao diện.

Ôn [bài học](/bai-hoc/javascript-event-loop-task-va-microtask/).
