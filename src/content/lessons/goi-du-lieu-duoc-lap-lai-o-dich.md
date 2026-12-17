---
title: "Các gói dữ liệu được ghép lại như thế nào?"
summary: "Hiểu ý tưởng chia thông tin thành gói nhỏ và dùng thứ tự để ghép lại."
grades: [3]
topic: "Gói dữ liệu mạng"
keywords: ["lớp 3","Gói dữ liệu mạng","goi du lieu duoc lap lai o dich"]
---

## Mục tiêu
- Hiểu thông điệp có thể chia thành gói nhỏ.
- Nhận ra gói cần thông tin nơi nhận và thứ tự.
- Mô tả cách phát hiện mảnh còn thiếu.

## Giải thích
Một hệ thống có thể chia nội dung thành các gói nhỏ để truyền. Mỗi gói mang thông tin giúp đưa tới nơi nhận và xác định vị trí của nó trong thông điệp. Nơi nhận tập hợp các gói theo thứ tự. Nếu thiếu gói, nội dung có thể phải chờ hoặc yêu cầu gửi lại. Đây là mô hình giải thích; thực tế còn có quy tắc kỹ thuật khác.

## Ví dụ cụ thể
Một bức tranh giấy được chia thành 4 mảnh đánh số. Người nhận xếp 1, 2, 3, 4 mới thấy bức tranh hoàn chỉnh.

## Bài luyện tập
Thông điệp có mảnh 1, 2, 4. Mảnh nào thiếu, và vì sao không nên đoán nội dung của mảnh đó?

### Đáp án
Thiếu mảnh 3. Chưa có dữ liệu thì không thể biết chính xác mảnh ấy chứa gì; cần chờ hoặc yêu cầu gửi lại.

