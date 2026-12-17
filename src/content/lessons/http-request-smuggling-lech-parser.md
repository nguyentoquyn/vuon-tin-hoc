---
title: "HTTP request smuggling – Khi proxy và máy chủ hiểu khác nhau về yêu cầu"
summary: "Phân tích rủi ro khi hai tầng HTTP xác định ranh giới yêu cầu không giống nhau."
grades: [12]
topic: "Đồng bộ phân tích HTTP qua proxy"
keywords: ["lớp 12", "HTTP request smuggling", "proxy", "Content-Length", "Transfer-Encoding"]
---

## Mục tiêu

- Mô tả cách hai parser HTTP khác nhau có thể chia một luồng thành yêu cầu khác nhau.
- Nhận biết header độ dài hoặc mã hóa truyền tải mơ hồ là tín hiệu cần từ chối.
- Nêu cách cấu hình proxy và backend nhất quán để giảm rủi ro.

## Một luồng, hai cách chia ranh giới

Proxy và máy chủ backend có thể diễn giải khác nhau các tiêu đề xác định độ dài nội dung HTTP. Nếu một tầng dùng Content-Length còn tầng kia ưu tiên Transfer-Encoding, một luồng byte có thể bị chia thành số yêu cầu khác nhau. Phần backend nghĩ là yêu cầu mới có thể bị ghép nhầm với dữ liệu còn lại của người gửi trước.

Phòng vệ là từ chối thông điệp có framing mơ hồ, chuẩn hóa hoặc tái tạo yêu cầu tại proxy, dùng parser đã cập nhật và giữ cùng quy tắc giữa các tầng. Không để proxy giữ lại phần thân chưa đọc rồi chuyển tiếp theo cách backend hiểu khác. Kiểm thử chỉ nên thực hiện trên môi trường được phép.

## Ví dụ

Proxy đọc một yêu cầu theo độ dài 40 byte, còn backend đọc theo một tiêu đề truyền tải khác và cho rằng phần thân kết thúc sớm hơn. Phần byte còn lại bị backend xem như bắt đầu yêu cầu kế tiếp. Nếu hai tầng không thống nhất, người vận hành có thể gắn dữ liệu của một yêu cầu vào phiên kế tiếp; cách phòng vệ là từ chối framing mơ hồ và cấu hình parser thống nhất.

## Luyện tập

1. Vì sao proxy và backend cần thống nhất cách xác định độ dài thân HTTP?
2. Một request có hai tiêu đề độ dài mâu thuẫn. Hệ thống nên xử lý thế nào?

## Đáp án gợi ý

1. Nếu mỗi tầng chia luồng byte ở vị trí khác, chúng có thể xử lý các yêu cầu khác nhau từ cùng một luồng.
2. Từ chối thông điệp mơ hồ thay vì cố đoán, rồi ghi log để quản trị viên kiểm tra.

Xem [cheatsheet của bài](/cheatsheet/http-request-smuggling-lech-parser/).
