---
title: "Tra nhanh – Thay thế dữ liệu bằng LRU"
summary: "Đưa mục vừa dùng về phía mới nhất và loại mục lâu chưa được dùng khi đầy."
grades: [11]
topic: "Chính sách thay thế bộ nhớ đệm"
keywords: ["lớp 11", "cache", "LRU", "cache hit", "cache miss"]
lesson: "bo-dem-lru-theo-thu-tu-truy-cap"
---

## Tra nhanh

- Chọn một chiều nhất quán cho thứ tự cũ đến mới.
- Mục đã có trong cache cho một lần trúng.
- Mỗi lần trúng làm mới thứ tự sử dụng của mục.
- Mục chưa có tạo một lần trượt và cần được nạp.
- Cache đầy thì loại mục lâu chưa dùng nhất.
- Theo dõi sau từng lần đọc để dự đoán lần loại tiếp theo.

Ôn [bài học](/bai-hoc/bo-dem-lru-theo-thu-tu-truy-cap/).
