---
title: "Tra nhanh · Commit hai pha cho giao dịch phân tán"
summary: "Ôn hai pha prepare/commit và trạng thái chờ khi có lỗi."
grades: [12]
topic: "Phối hợp giao dịch giữa nhiều hệ thống"
keywords: ["lớp 12", "2PC", "prepare", "commit"]
lesson: "commit-hai-pha"
---

## Tra cứu nhanh

- Điều phối viên gửi yêu cầu chuẩn bị tới mọi bên tham gia.
- Mỗi bên trả lời sẵn sàng hoặc từ chối theo khả năng thực hiện.
- Chỉ khi tất cả sẵn sàng mới chọn quyết định commit chung.
- Nếu có bên từ chối, điều phối viên ra quyết định hủy.
- Ghi nhật ký giúp bên tham gia phục hồi trạng thái sau sự cố.
- Lỗi giữa hai pha có thể khiến bên tham gia phải giữ tài nguyên và chờ.

Ôn [bài học](/bai-hoc/commit-hai-pha/).
