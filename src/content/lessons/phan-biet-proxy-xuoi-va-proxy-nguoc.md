---
title: "Forward Proxy và Reverse Proxy khác nhau thế nào?"
summary: "Xác định proxy đại diện cho máy khách hay đứng trước các máy chủ."
grades: [9]
topic: "Vị trí và vai trò của proxy mạng"
keywords: ["lớp 9","proxy","máy khách","máy chủ","mạng"]
---

## Sau bài này
- Xác định ai cấu hình proxy xuôi để truy cập ra ngoài.
- Giải thích proxy ngược nhận yêu cầu thay mặt cụm máy chủ.
- Nhận ra cả hai đều có thể lọc, ghi nhận hoặc chuyển tiếp yêu cầu.

## Hỏi proxy đứng về phía nào

Proxy xuôi nằm phía người dùng: thiết bị gửi yêu cầu tới proxy, proxy thay mặt thiết bị kết nối dịch vụ bên ngoài. Trường học có thể dùng proxy xuôi để áp dụng quy tắc truy cập.

Proxy ngược nằm trước một hay nhiều máy chủ: người dùng gửi yêu cầu tới proxy ngược, nó chọn máy chủ phù hợp phía sau. Proxy ngược có thể cân bằng tải hoặc kết thúc TLS. Cần cấu hình tin cậy đúng vì proxy nhìn thấy một phần lưu lượng đi qua nó.

## Ví dụ

Một lớp truy cập web qua máy chủ lọc do trường quản lý là mô hình proxy xuôi. Trang thư viện dùng cổng tiếp nhận rồi chuyển yêu cầu tới một trong ba máy chủ là proxy ngược.

## Luyện tập
1. Proxy do tổ chức của người dùng cấu hình để giới hạn trang web đứng về phía nào?
2. Máy chủ tiếp nhận yêu cầu rồi chọn một máy chủ ứng dụng phía sau là proxy nào?

### Đáp án gợi ý
1. Proxy xuôi.
2. Proxy ngược.

Xem [cheatsheet của bài](/cheatsheet/phan-biet-proxy-xuoi-va-proxy-nguoc/).
