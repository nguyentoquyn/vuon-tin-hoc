---
title: "Tra nhanh – Cache HTTP bằng ETag"
summary: "Gửi mã phiên bản để máy chủ trả 304 nếu nội dung chưa đổi."
grades: [12]
topic: "Tối ưu truyền tải nội dung web"
keywords: ["lớp 12", "ETag", "HTTP cache", "304"]
lesson: "bo-nho-dem-http-etag"
---

## Luồng trao đổi

- Máy chủ trả nội dung kèm `ETag`.
- Khách lưu bản và mã phiên bản.
- Lần sau gửi `If-None-Match`.
- Chưa đổi: `304`, dùng bản đã lưu.
- ETag không mã hóa và không thay thế quyền truy cập.

Ôn [bài Bộ nhớ đệm HTTP với ETag và phản hồi 304](/bai-hoc/bo-nho-dem-http-etag/).
