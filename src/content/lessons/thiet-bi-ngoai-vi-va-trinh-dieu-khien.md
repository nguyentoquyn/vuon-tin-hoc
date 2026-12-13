---
title: "Trình điều khiển nối thiết bị ngoại vi với hệ điều hành"
summary: "Theo dấu tín hiệu từ một thiết bị ngoại vi tới ứng dụng và xác định lớp cần kiểm tra."
grades: [9]
topic: "Hệ điều hành và thiết bị ngoại vi"
keywords: ["lớp 9", "driver", "thiết bị ngoại vi", "hệ điều hành", "máy in"]
---

## Mục tiêu

- Nêu vai trò của trình điều khiển thiết bị.
- Phân biệt hệ điều hành nhận ra thiết bị với ứng dụng đang chọn thiết bị đó.
- Xác định điểm kiểm tra tiếp theo từ hai dấu hiệu quan sát được.

## Giải thích

**Trình điều khiển** (driver) giúp hệ điều hành giao tiếp với một loại phần cứng. Nhiều ngoại vi tiêu chuẩn dùng trình điều khiển có sẵn. Hệ điều hành cung cấp tên, khả năng và cách truy cập thiết bị để các ứng dụng dùng chung.

Ứng dụng còn chọn thiết bị và tùy chọn theo công việc, chẳng hạn khổ giấy và số mặt in. Có thể hình dung ba bước là phần cứng kết nối với máy, hệ điều hành nhận thiết bị, rồi ứng dụng chọn thiết bị. Kiểm tra bước sớm nhất đang có dấu hiệu bất thường sẽ thu hẹp phạm vi tìm lỗi.

## Ví dụ

Nhóm làm phiếu hướng dẫn dựng mô hình nối máy in qua USB. Họ mở mục quản lý máy in của hệ điều hành, chọn đúng máy và in một trang kiểm tra trên giấy A4. Trang kiểm tra ra đúng. Khi in phiếu từ ứng dụng, bố cục bị thu nhỏ vì công việc in đang đặt khổ A5. Nhóm đổi khổ trong hộp thoại in của ứng dụng, xem trước bố cục rồi in lại một trang để xác nhận.

## Luyện tập

1. Trang kiểm tra của hệ điều hành in đúng. Một tài liệu khác bị in hai mặt trong khi cần một mặt. Em kiểm tra ở đâu?
2. Máy không liệt kê bộ đọc thẻ vừa cắm. Hai kiểm tra đầu tiên có thể là gì?

## Đáp án gợi ý

1. Mở tùy chọn của công việc in trong ứng dụng, kiểm tra đúng máy in và chọn chế độ in một mặt.
2. Xem kết nối vật lý có chắc chắn rồi kiểm tra hệ điều hành có nhận thiết bị và nạp trình điều khiển phù hợp hay không.

Xem [cheatsheet của bài](/cheatsheet/thiet-bi-ngoai-vi-va-trinh-dieu-khien/).
