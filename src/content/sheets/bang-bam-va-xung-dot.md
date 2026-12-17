---
title: "Tra nhanh – Bảng băm"
summary: "Hàm băm chọn ngăn; khi va chạm, cần lưu và so sánh lại khóa thật."
grades: [11]
topic: "Chuyên đề lựa chọn Khoa học máy tính: cấu trúc dữ liệu"
keywords: ["lớp 11", "bảng băm", "hash table", "va chạm"]
lesson: "bang-bam-va-xung-dot"
---

## Tra cứu bằng bảng băm

1. Tính chỉ số ngăn từ khóa.
2. Mở ngăn đó.
3. Tìm đúng khóa trong ngăn và lấy giá trị.
4. Khi thêm khóa mới, xử lý trường hợp ngăn đã có mục.

- Va chạm: khóa khác nhau cùng chỉ số ngăn.
- Nối chuỗi lưu nhiều cặp khóa–giá trị tại một ngăn.
- Phải so sánh khóa thật sau khi băm.
- Dùng `dict`/`set` trong Python thông thường; ví dụ tự cài chỉ để học.

Ôn [bài Bảng băm và cách xử lý va chạm](/bai-hoc/bang-bam-va-xung-dot/).
