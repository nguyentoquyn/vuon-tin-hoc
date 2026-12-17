---
title: "Tra nhanh – Bloom filter"
summary: "Lọc sơ bộ bằng bit; câu trả lời có thể dương tính giả."
grades: [11]
topic: "Cấu trúc dữ liệu xác suất"
keywords: ["lớp 11", "Bloom filter", "hash"]
lesson: "bloom-filter-sang-loc-tap-hop"
---

## Cách đọc

- Thêm phần tử: bật các bit do hàm băm chọn.
- Có bit 0 khi tra: chắc chắn chưa có.
- Tất cả bit 1: có thể đã có.
- Có dương tính giả; chuẩn thông thường không có âm tính giả.
- Dùng để lọc, rồi xác nhận ở kho dữ liệu thật.

Ôn [bài Bloom filter: lọc nhanh khả năng một phần tử đã xuất hiện](/bai-hoc/bloom-filter-sang-loc-tap-hop/).
