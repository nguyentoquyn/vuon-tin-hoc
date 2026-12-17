---
title: "Tra nhanh – Dùng vector clock để so quan hệ nhân quả"
summary: "Ôn các bước và điểm cần kiểm tra về hệ phân tán: đồng hồ vectơ."
grades: [11]
topic: "Hệ phân tán: đồng hồ vectơ"
keywords: ["lớp 11", "vector clock", "đồng hồ vectơ", "quan hệ nhân quả", "tiến trình"]
lesson: "vector-clock-va-thu-tu-nhan-qua"
---

## Tra nhanh

- Mỗi tiến trình có một thành phần bộ đếm.
- Sự kiện cục bộ làm tăng thành phần của tiến trình.
- Nhận thông điệp: lấy max từng thành phần rồi tăng bên nhận.
- U < V nếu mọi thành phần U ≤ V và có một thành phần nhỏ hơn.
- Vector không so sánh được có thể là sự kiện độc lập.
- Vector clock tốn chỗ theo số tiến trình.

Ôn [bài học](/bai-hoc/vector-clock-va-thu-tu-nhan-qua/).

