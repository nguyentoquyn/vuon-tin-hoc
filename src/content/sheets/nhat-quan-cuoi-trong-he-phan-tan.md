---
title: "Tra nhanh – Khi nào các bản sao dữ liệu đồng nhất? (Eventual Consistency)"
summary: "Ôn các bước và điểm cần kiểm tra về mô hình nhất quán trong hệ phân tán."
grades: [12]
topic: "Mô hình nhất quán trong hệ phân tán"
keywords: ["lớp 12", "nhất quán cuối cùng", "bản sao dữ liệu", "hệ phân tán", "đồng bộ"]
lesson: "nhat-quan-cuoi-trong-he-phan-tan"
---

## Tra nhanh

- Bản sao có thể lệch trong thời gian truyền cập nhật.
- Khi ngừng ghi mới, chúng cần tiếp tục trao đổi để hội tụ.
- Hội tụ cuối cùng không phải đọc sau ghi tức thời.
- Mất thông điệp lâu dài có thể ngăn hội tụ.
- Ghi đồng thời cần quy tắc hợp nhất/xung đột.
- Giao diện nên cho biết dữ liệu có thể đã cũ.

Ôn [bài học](/bai-hoc/nhat-quan-cuoi-trong-he-phan-tan/).

