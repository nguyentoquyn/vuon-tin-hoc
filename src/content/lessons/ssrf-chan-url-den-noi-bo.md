---
title: "Chặn SSRF khi máy chủ lấy URL theo yêu cầu"
summary: "Giới hạn nơi máy chủ được kết nối để URL do người dùng nhập không chạm vào dịch vụ nội bộ."
grades: [12]
topic: "Phòng vệ máy chủ khi lấy tài nguyên bên ngoài"
keywords: ["lớp 12", "SSRF", "URL", "mạng nội bộ", "allowlist"]
---

## Mục tiêu

- Mô tả SSRF là việc khiến máy chủ gửi yêu cầu tới đích do người dùng kiểm soát.
- Chọn allowlist đích được phép thay vì chấp nhận mọi địa chỉ.
- Nêu các kiểm tra với DNS, chuyển hướng và địa chỉ nội bộ.

## Máy chủ có thể nhìn thấy mạng riêng

Ứng dụng có thể cho phép người dùng nhập URL để tạo ảnh thu nhỏ hoặc tải dữ liệu. Nếu máy chủ mở URL tùy ý, nó có thể gửi yêu cầu từ mạng tin cậy tới dịch vụ nội bộ mà người dùng bên ngoài không truy cập trực tiếp được. Đây là một dạng server-side request forgery (SSRF).

Phòng vệ nên dùng danh sách máy chủ đích được phép, giới hạn cổng và giao thức, phân giải tên rồi chặn loopback, địa chỉ riêng, link-local và địa chỉ đặc biệt. Kiểm tra lại sau chuyển hướng; có thể tắt chuyển hướng tự động. DNS có thể thay đổi giữa bước kiểm tra và kết nối, nên lớp mạng cũng cần giới hạn egress. Không dựa riêng vào việc chuỗi URL “trông an toàn”.

## Ví dụ

Một dịch vụ chỉ cần lấy ảnh từ cdn.lop.edu.vn. Thay vì cho nhập mọi URL, ứng dụng chỉ cho phép HTTPS và tên miền trong allowlist, chặn địa chỉ nội bộ sau khi phân giải DNS và từ chối chuyển hướng sang host khác. Tường lửa outbound cũng không cho máy chủ ảnh kết nối tới mạng quản trị.

## Luyện tập

1. Một URL có tên miền hợp lệ nhưng DNS phân giải tới địa chỉ loopback. Có nên cho máy chủ kết nối không?
2. Vì sao cần xem lại đích sau khi máy chủ nhận chuyển hướng HTTP?

## Đáp án gợi ý

1. Không; cần chặn địa chỉ loopback và các dải nội bộ/đặc biệt.
2. Host chuyển hướng có thể khác host đã được kiểm tra và đưa yêu cầu tới mạng không được phép.

Xem [cheatsheet của bài](/cheatsheet/ssrf-chan-url-den-noi-bo/).
