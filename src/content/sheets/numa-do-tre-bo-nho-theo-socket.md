---
title: "Tra nhanh · NUMA khiến RAM ở socket khác có độ trễ khác"
summary: "Ôn các bước và điểm cần kiểm tra về kiến trúc nhiều socket và numa."
grades: [11]
topic: "Kiến trúc nhiều socket và NUMA"
keywords: ["lớp 11", "NUMA", "socket", "độ trễ bộ nhớ", "máy nhiều bộ xử lý"]
lesson: "numa-do-tre-bo-nho-theo-socket"
---

## Tra nhanh

- Mỗi socket có RAM gần gắn với nó.
- NUMA có độ trễ khác nhau tùy nơi đặt dữ liệu.
- Local thường nhanh hơn remote trong cấu hình đo.
- NUMA khác tính cục bộ trong cache line.
- Đặt luồng và dữ liệu gần nhau có thể giảm truy cập xa.
- Số liệu phụ thuộc cấu hình máy, cần đo đúng môi trường.

Ôn [bài học](/bai-hoc/numa-do-tre-bo-nho-theo-socket/).

