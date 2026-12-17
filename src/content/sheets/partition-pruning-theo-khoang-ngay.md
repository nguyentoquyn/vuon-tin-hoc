---
title: "Tra nhanh – Partition Pruning – Bỏ qua phân vùng không cần truy vấn"
summary: "Nhớ cách dùng điều kiện truy vấn để bỏ phân vùng."
grades: [12]
topic: "Phân vùng dữ liệu cho truy vấn lớn"
keywords: ["lớp 12", "partition pruning", "phân vùng", "ngày"]
lesson: "partition-pruning-theo-khoang-ngay"
---

## Tra cứu nhanh

- Phân vùng chia dữ liệu theo khóa như ngày hoặc khu vực.
- Điều kiện truy vấn giúp xác định phần nào có thể chứa kết quả.
- Bỏ phân vùng ngoài khoảng trước khi đọc tệp chi tiết.
- Lọc biên chính xác bên trong các phân vùng còn lại.
- Điều kiện cần tương thích với khóa phân vùng để được suy ra.
- Nhiều phân vùng nhỏ làm tăng chi phí metadata và lập lịch.

Ôn [bài học](/bai-hoc/partition-pruning-theo-khoang-ngay/).
