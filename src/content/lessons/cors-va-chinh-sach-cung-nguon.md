---
title: "CORS kiểm soát trang web gọi máy chủ khác nguồn"
summary: "Hiểu same-origin policy, preflight và cách máy chủ cho phép những trang web được đọc phản hồi."
grades: [10]
topic: "CORS và chính sách cùng nguồn"
keywords: ["lớp 10","CORS","same-origin policy","trình duyệt","API","web"]
---

## Mục tiêu

- Xác định nguồn (origin) bằng giao thức, tên máy chủ và cổng.
- Giải thích vai trò của same-origin policy và CORS trong trình duyệt.
- Đọc ý nghĩa của phản hồi cho phép một nguồn cụ thể.

## Giải thích

Nguồn của một trang web gồm **giao thức**, **tên máy chủ** và **cổng**. Ví dụ, https://lop.example và https://api.example khác nguồn vì tên máy chủ khác. Same-origin policy giới hạn cách mã trên một trang đọc dữ liệu từ nguồn khác.

CORS là cơ chế phía máy chủ công bố nguồn nào được trình duyệt cho phép đọc phản hồi. Với một số yêu cầu, trình duyệt gửi yêu cầu kiểm tra trước bằng phương thức OPTIONS để hỏi máy chủ có cho phép phương thức và tiêu đề sắp dùng không. Cấu hình nên cho phép đúng nguồn cần thiết, không mở rộng vô cớ.

CORS không phải cơ chế đăng nhập và không ngăn mọi chương trình ngoài trình duyệt gửi yêu cầu. Máy chủ vẫn cần xác thực, phân quyền và kiểm tra dữ liệu. Nếu dùng thông tin đăng nhập trong cookie, quy tắc nguồn và thông tin xác thực cần được cấu hình thận trọng.

## Ví dụ

Trang https://lop.example gọi API ở https://api.example. API có thể trả tiêu đề Access-Control-Allow-Origin: https://lop.example. Trình duyệt dùng phản hồi đó để quyết định liệu mã trang được đọc kết quả hay không. Không mở quyền cho mọi nguồn khi máy chủ đồng thời cho phép thông tin xác thực theo cookie.

## Luyện tập

1. http://lop.example và https://lop.example có cùng nguồn không?
2. CORS được cấu hình chủ yếu ở trình duyệt gửi hay máy chủ trả lời?
3. CORS có thay thế kiểm tra quyền của người dùng ở máy chủ không?

## Đáp án gợi ý

1. Không; giao thức khác nhau.
2. Máy chủ trả các tiêu đề cho phép; trình duyệt thực thi quy tắc khi trang đọc phản hồi.
3. Không. Máy chủ vẫn phải xác thực và phân quyền.

