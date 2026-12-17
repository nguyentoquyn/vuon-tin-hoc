---
title: "Tra nhanh – Nhiều stream trong HTTP/2"
summary: "Theo dõi mã stream và giới hạn của nhiều trao đổi trên một kết nối TCP."
grades: [9]
topic: "Ghép luồng dữ liệu trong HTTP/2"
keywords: ["lớp 9","HTTP/2","stream","TCP"]
lesson: "http2-phan-luong-tren-mot-ket-noi"
---

## Tra nhanh
- Mỗi stream có mã riêng trong kết nối HTTP/2.
- Frame của nhiều stream có thể xen kẽ.
- Mã stream giúp ghép dữ liệu về đúng yêu cầu.
- Một kết nối TCP có thể phục vụ nhiều trao đổi.
- Mất gói TCP vẫn có thể làm chờ byte phía sau.
- Multiplexing giảm một số kết nối, không xóa mọi độ trễ.

Ôn [bài học](/bai-hoc/http2-phan-luong-tren-mot-ket-noi/).
