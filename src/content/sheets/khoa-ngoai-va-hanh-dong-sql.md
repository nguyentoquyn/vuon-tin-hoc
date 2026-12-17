---
title: "Tra nhanh – Khóa ngoại và hành động xóa"
summary: "Chọn cách bảo vệ hàng được bảng khác tham chiếu."
grades: [11]
topic: "Toàn vẹn tham chiếu trong cơ sở dữ liệu"
keywords: ["lớp 11", "SQL", "foreign key", "CASCADE"]
lesson: "khoa-ngoai-va-hanh-dong-sql"
---

## Khi xóa hàng cha

- Khóa ngoại bảo vệ liên kết giữa hai bảng.
- `RESTRICT`: từ chối xóa khi còn hàng con.
- `SET NULL`: bỏ liên kết nếu cột cho phép rỗng.
- `CASCADE`: xóa hàng con theo hàng cha.
- Chọn theo vòng đời dữ liệu, không dùng CASCADE tùy tiện.

Ôn [bài Khóa ngoại và hành động khi xóa dữ liệu](/bai-hoc/khoa-ngoai-va-hanh-dong-sql/).
