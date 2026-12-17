---
title: "Tra nhanh – Hàng đợi ưu tiên dùng Min-Heap"
summary: "Dùng heap để lấy phần tử ưu tiên cao nhất nhanh chóng."
grades: [12]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc dữ liệu"
keywords: ["lớp 12", "heap", "heapq", "hàng đợi ưu tiên"]
lesson: "heap-hang-doi-uu-tien"
---

## Min-heap trong Python

```python
import heapq

tasks = []
heapq.heappush(tasks, (2, "ôn bài"))
heapq.heappush(tasks, (1, "nộp bài"))
priority, task = heapq.heappop(tasks)
```

- Phần tử nhỏ nhất ở đầu heap; số ưu tiên nhỏ hơn được lấy trước.
- `heappush` và `heappop`: `O(log n)`.
- Xem phần tử đầu mà chưa lấy: `tasks[0]`.
- Nếu ưu tiên bằng nhau, thêm bộ đếm tăng dần làm khóa phụ.

Ôn [bài Heap và hàng đợi ưu tiên](/bai-hoc/heap-hang-doi-uu-tien/).
