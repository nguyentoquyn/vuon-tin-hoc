---
title: "Tra nhanh – Tương thích API"
summary: "Bảo toàn hợp đồng đang dùng hoặc chuẩn bị chuyển đổi có thông báo."
grades: [10]
topic: "Tương thích ngược của API"
keywords: ["lớp 10","API","tương thích ngược","hợp đồng","breaking change","JSON"]
lesson: "api-tuong-thich-nguoc"
---

## Tra nhanh

1. API là hợp đồng mà chương trình khách dựa vào.
2. Thêm trường tùy chọn thường ít rủi ro hơn xóa hoặc đổi kiểu trường.
3. Đổi tên hay ý nghĩa trường có thể phá mã khách cũ.
4. Giữ khách tương thích bằng cách bổ sung thay vì thay thế khi phù hợp.
5. Thông báo thời điểm ngừng trường cũ và hướng dẫn chuyển đổi.
6. Kiểm tra phiên bản cũ và các khách quan trọng trước khi phát hành.

## Ví dụ

Giữ trường ten trong giai đoạn chuyển tiếp khi bổ sung nhan; chỉ bỏ sau khi khách đã nâng cấp.

Ôn [bài Thay đổi API mà không làm hỏng ứng dụng cũ](/bai-hoc/api-tuong-thich-nguoc/).

