---
title: "Tra nhanh – Fetch JSON"
summary: "Chờ yêu cầu mạng, xác nhận HTTP thành công rồi đọc nội dung JSON."
grades: [12]
topic: "Lập trình tương tác phía trình duyệt"
keywords: ["lớp 12", "fetch", "JavaScript", "JSON"]
lesson: "javascript-fetch-json"
---

## Quy trình

1. `await fetch(url)` gửi yêu cầu.
2. Kiểm tra `response.ok` (404/500 không tự vào `catch`).
3. `await response.json()` đọc thân phản hồi.
4. Hiển thị an toàn bằng `textContent`.
5. Bắt lỗi mạng/HTTP và báo trạng thái dễ hiểu.

Ôn [bài Lấy dữ liệu JSON từ API bằng Fetch](/bai-hoc/javascript-fetch-json/).
