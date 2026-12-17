---
title: "Tra nhanh – Lấy mẫu reservoir"
summary: "Giữ mẫu ngẫu nhiên công bằng từ luồng mà chưa biết độ dài."
grades: [9]
topic: "Lấy mẫu trực tuyến trên luồng dữ liệu"
keywords: ["lớp 9","reservoir sampling","mẫu trực tuyến"]
lesson: "lay-mau-bang-reservoir-tren-luong-chua-biet-do-dai"
---

## Tra nhanh
- Cần biết kích thước mẫu k, không cần biết độ dài luồng.
- Lưu k mục đầu vào reservoir.
- Với mục i, chọn ngẫu nhiên j từ 1 đến i.
- Nếu j≤k, thay mục thứ j trong reservoir.
- Mỗi mục có cùng cơ hội được giữ sau cùng.
- Bộ nhớ chỉ tăng theo k, không theo tổng luồng.

Ôn [bài học](/bai-hoc/lay-mau-bang-reservoir-tren-luong-chua-biet-do-dai/).
