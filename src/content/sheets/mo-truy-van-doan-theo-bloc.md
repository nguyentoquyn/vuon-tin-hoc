---
title: "Tra nhanh – Truy vấn đoạn theo Mo"
summary: "Sắp xếp truy vấn tĩnh theo khối rồi duy trì đoạn hiện hành bằng hai biên."
grades: [11]
topic: "Truy vấn ngoại tuyến trên dãy"
keywords: ["lớp 11", "Mo", "đoạn nửa mở", "offline"]
lesson: "mo-truy-van-doan-theo-bloc"
---

## Sáu điểm cần nhớ

- Mo dùng khi dãy tĩnh và có thể biết toàn bộ truy vấn trước khi xử lý.
- Chia vị trí đầu trái thành khối độ dài xấp xỉ căn bậc hai của N.
- Sắp truy vấn theo khối L rồi theo R; có thể đảo chiều R giữa các khối.
- Giữ đoạn nửa mở [L,R) cùng trạng thái như tần suất và số giá trị phân biệt.
- Thêm giá trị tăng số phân biệt khi tần suất 0→1; bỏ giảm khi tần suất 1→0.
- Thường có khoảng O((N+Q)√N) lần di chuyển biên; không phù hợp nếu không thể thêm/bỏ hiệu quả.

Ôn [bài Truy vấn đoạn theo Mo](/bai-hoc/mo-truy-van-doan-theo-bloc/).

