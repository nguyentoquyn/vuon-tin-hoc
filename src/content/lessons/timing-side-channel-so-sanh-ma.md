---
title: "Rò rỉ thời gian khi so sánh mã xác thực"
summary: "Nhận biết vòng lặp dừng sớm có thể làm lộ số ký tự đầu khớp của một bí mật."
grades: [12]
topic: "Kênh kề thời gian trong xác thực"
keywords: ["lớp 12", "timing side-channel", "constant-time", "MAC", "xác thực"]
---

## Mục tiêu

- Mô tả phép so sánh dừng sớm và lượng thông tin thời gian có thể lộ.
- Chọn phép so sánh thời gian gần như cố định cho mã có độ dài chuẩn hóa.
- Nêu vì sao biện pháp này không loại bỏ mọi dạng kênh kề.

## Thời gian xử lý cũng là dữ liệu quan sát được

Một phép so sánh chuỗi thông thường có thể dừng ngay ở ký tự đầu tiên khác nhau. Nếu thời gian phản hồi thay đổi theo độ dài phần đầu khớp, người gửi nhiều ứng viên có thể suy ra thêm thông tin về mã xác thực. Độ trễ mạng tạo nhiễu, nhưng lặp nhiều lần có thể làm lộ khác biệt nhỏ trong một số môi trường.

Hàm so sánh constant-time được thiết kế để thời gian không phụ thuộc vị trí sai đầu tiên; thường cần chuẩn hóa độ dài, xử lý toàn bộ byte và dùng thư viện mật mã phù hợp. Nó giảm một kênh thời gian cụ thể, không thay thế giới hạn tốc độ, kiểm soát quyền truy cập hay bảo vệ phần cứng khỏi mọi kênh kề.

## Ví dụ

Máy chủ kiểm MAC có độ dài 32 byte. Hàm thường trả về ở byte đầu khác nhau; hàm constant-time duyệt đủ 32 byte rồi mới trả kết quả. Ứng dụng vẫn cần trả thông báo lỗi chung và giới hạn số lần thử.

## Luyện tập

1. Hàm so sánh dừng sau byte thứ 2 khi sai, còn mã đúng dài 32 byte. Khác biệt thời gian có thể tiết lộ điều gì?
2. Dùng constant-time compare có loại bỏ nhu cầu giới hạn số lần thử không?

## Đáp án gợi ý

1. Nó có thể tạo dấu hiệu rằng vài byte đầu đã khớp; một kênh quan sát thời gian có thể bị lợi dụng.
2. Không. Cần phòng vệ nhiều lớp như giới hạn tốc độ và thông báo không tiết lộ chi tiết.

Xem [cheatsheet của bài](/cheatsheet/timing-side-channel-so-sanh-ma/).
