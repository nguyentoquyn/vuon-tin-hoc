---
title: "Tra nhanh – Python – Kiểm soát thay đổi thuộc tính bằng property"
summary: "Đặt kiểm tra ở setter để gán từ mọi chỗ đều theo một quy tắc."
grades: [10]
topic: "Lập trình hướng đối tượng bằng Python"
keywords: ["lớp 10","Python","property","getter","setter","kiểm tra giá trị"]
lesson: "python-kiem-soat-thuoc-tinh-property"
---

## Đọc và gán thuộc tính

- **Getter** dưới `@property` chạy khi đọc thuộc tính.
- **Setter** dưới `@muc.setter` chạy khi gán `muc`.
- **Ô lưu nội bộ** như `_muc` giữ giá trị đã qua kiểm tra.
- **Lỗi đầu vào** nên được báo trước khi ghi thay đổi.
- **Khởi tạo** có thể đi qua setter để dùng chung quy tắc.
- **Gán vào tên property trong setter** gọi lại chính setter và gây đệ quy.

Ôn [bài học đầy đủ](/bai-hoc/python-kiem-soat-thuoc-tinh-property/).
