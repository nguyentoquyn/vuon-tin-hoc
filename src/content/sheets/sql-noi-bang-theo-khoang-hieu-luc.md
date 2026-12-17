---
title: "Tra nhanh – Nối SQL theo khoảng hiệu lực"
summary: "Dùng khóa và hai mốc thời gian để tìm dòng lịch sử đúng với sự kiện."
grades: [12]
topic: "Truy vấn dữ liệu lịch sử theo thời điểm"
keywords: ["lớp 12", "SQL", "khoảng hiệu lực", "temporal join", "lịch sử"]
lesson: "sql-noi-bang-theo-khoang-hieu-luc"
---

## Tra nhanh

- Nối theo khóa đối tượng trước.
- Yêu cầu ngày sự kiện lớn hơn hoặc bằng ngày bắt đầu.
- Yêu cầu ngày sự kiện nhỏ hơn ngày kết thúc nếu có.
- Quy ước `NULL` ở mốc kết thúc là chưa có điểm kết thúc.
- Kiểm tra từng khóa có khoảng trống hoặc chồng nhau hay không.
- Dùng `LEFT JOIN` khi muốn nhìn thấy sự kiện chưa khớp lịch sử.

Ôn [bài học](/bai-hoc/sql-noi-bang-theo-khoang-hieu-luc/).
