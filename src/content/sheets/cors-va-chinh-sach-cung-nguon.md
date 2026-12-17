---
title: "Tra nhanh – CORS"
summary: "Kiểm tra nguồn của trang và hiểu máy chủ cấp phép đọc phản hồi như thế nào."
grades: [10]
topic: "CORS và chính sách cùng nguồn"
keywords: ["lớp 10","CORS","same-origin policy","trình duyệt","API","web"]
lesson: "cors-va-chinh-sach-cung-nguon"
---

## Tra nhanh

1. Origin gồm giao thức, hostname và cổng.
2. Khác một trong ba thành phần có thể thành khác nguồn.
3. Same-origin policy giới hạn trang đọc dữ liệu từ nguồn khác.
4. Máy chủ dùng tiêu đề CORS để nêu nguồn được phép.
5. Một số yêu cầu cần trình duyệt gửi OPTIONS preflight.
6. CORS không thay thế đăng nhập, phân quyền hay kiểm tra dữ liệu.

## Ví dụ

Trang https://lop.example chỉ đọc API khác nguồn nếu phản hồi API cho phép nguồn đó.

Ôn [bài CORS kiểm soát trang web gọi máy chủ khác nguồn](/bai-hoc/cors-va-chinh-sach-cung-nguon/).

