---
title: "DNS lưu nhiều loại bản ghi cho dịch vụ mạng"
summary: "Phân biệt bản ghi địa chỉ, bí danh và máy chủ thư để hiểu DNS phục vụ nhiều dịch vụ hơn việc tìm IP trang web."
grades: [9]
topic: "Các loại bản ghi DNS"
keywords: ["lớp 9","DNS","A","AAAA","CNAME","MX","TXT"]
---

## Mục tiêu

- Phân biệt bản ghi A, AAAA, CNAME, MX và TXT ở mức chức năng.
- Theo dõi cách một tên miền có thể trỏ tới nhiều dịch vụ.
- Giải thích vì sao kết quả DNS có thể được lưu tạm theo TTL.

## Giải thích

DNS là hệ thống phân tán lưu các **bản ghi** về tên miền. Bản ghi A ánh xạ tên tới địa chỉ IPv4; AAAA tới địa chỉ IPv6. CNAME tạo bí danh tới một tên khác. MX chỉ ra máy chủ nhận thư cho tên miền. TXT lưu văn bản phục vụ các mục đích như xác minh quyền quản lý tên miền hoặc công bố chính sách gửi thư.

Một bản ghi không phải là toàn bộ trang web hay hộp thư. DNS trả thông tin để ứng dụng tiếp tục kết nối tới dịch vụ thích hợp. TTL (thời gian sống) hướng dẫn bộ nhớ đệm giữ kết quả trong bao lâu; khi cấu hình đổi, một số người dùng vẫn có thể thấy kết quả cũ cho tới khi cache hết hạn.

## Ví dụ

~~~text
portal.example.test   A       192.0.2.40
portal.example.test   AAAA    2001:db8::40
www.example.test      CNAME   portal.example.test
example.test          MX      mail.example.test
~~~

Máy khách có thể hỏi địa chỉ của www; hệ thống theo bí danh tới tên đích. Người gửi thư cần tra MX thay vì dùng bản ghi A của trang web.

## Luyện tập

1. Bản ghi nào dùng để tìm địa chỉ IPv6?
2. Bản ghi nào giúp máy gửi tìm máy chủ nhận thư?
3. DNS đổi ngay lập tức trên mọi thiết bị sau khi chỉnh bản ghi không?

## Đáp án gợi ý

1. AAAA.
2. MX.
3. Không nhất thiết; cache có thể còn giữ kết quả cũ trong thời gian TTL.

