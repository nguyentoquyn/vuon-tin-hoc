---
title: "Tra nhanh về đồng hồ Lamport"
summary: "Cập nhật bộ đếm khi xử lý nội bộ, gửi và nhận."
grades: [11]
topic: "Hệ thống phân tán"
keywords: ["lớp 11","Lamport","đồng hồ logic","thứ tự sự kiện","thông điệp","quan hệ nhân quả"]
lesson: "dong-ho-logic-lamport"
---

## Cập nhật theo loại sự kiện

- **Khởi tạo** mỗi tiến trình ở 0.
- **Xử lý nội bộ** tăng bộ đếm của tiến trình thêm một.
- **Gửi** tăng một rồi gắn số mới vào thông điệp.
- **Nhận** đặt số mới bằng giá trị lớn hơn giữa bộ đếm địa phương và số nhận được, rồi cộng một.
- **Thứ tự ảnh hưởng** kéo theo số logic tăng.
- **Hai số khác nhau** có thể thuộc các sự kiện không liên quan nhân quả.

Ôn [bài học đầy đủ](/bai-hoc/dong-ho-logic-lamport/).
