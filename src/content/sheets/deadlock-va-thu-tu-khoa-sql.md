---
title: "Tra nhanh – Deadlock SQL"
summary: "Nhận ra chu trình chờ và xử lý thử lại có giới hạn."
grades: [11]
topic: "Đồng thời và điều phối giao dịch"
keywords: ["lớp 11", "deadlock", "SQL", "khóa"]
lesson: "deadlock-va-thu-tu-khoa-sql"
---

## Dấu hiệu và cách giảm

- A giữ tài nguyên X, chờ Y; B giữ Y, chờ X.
- Hệ quản trị có thể rollback một giao dịch.
- Truy cập nhiều hàng theo cùng thứ tự.
- Giữ giao dịch ngắn, xử lý lỗi rõ ràng.
- Chỉ thử lại giới hạn; chú ý tác dụng phụ bị lặp.

Ôn [bài Deadlock và thứ tự khóa trong giao dịch SQL](/bai-hoc/deadlock-va-thu-tu-khoa-sql/).
