---
title: "Đặt mục tiêu khôi phục hệ thống bằng RPO và RTO"
summary: "Tách thời gian dữ liệu có thể bị mất khỏi thời gian dịch vụ có thể ngừng hoạt động."
grades: [10]
topic: "Khôi phục và duy trì dịch vụ số"
keywords: ["lớp 10","RPO","RTO","sao lưu","khôi phục","diễn tập"]
---

## Mục tiêu

- Giải thích mục tiêu điểm khôi phục RPO và mục tiêu thời gian khôi phục RTO.
- Tính hai khoảng thời gian từ nhật ký của một sự cố giả định.
- Xác định điều gì cần đo trong lần diễn tập.

## Hai mục tiêu đo từ mốc sự cố

**RPO** đặt giới hạn mất dữ liệu, tính theo thời gian. Ví dụ mục tiêu RPO 30 phút nghĩa là nhóm chấp nhận mất tối đa các thay đổi của 30 phút trước sự cố. **RTO** là mục tiêu về thời gian từ khi dịch vụ gián đoạn đến khi phục vụ trở lại ở mức đã thống nhất.

Khoảng cách giữa hai lần sao lưu chỉ là một phần của kế hoạch. Nếu lần sao lưu gần nhất hỏng hoặc dữ liệu chưa nhất quán, điểm khôi phục thật có thể cũ hơn. Khi diễn tập, ghi cả thời điểm dữ liệu của bản phục hồi và giờ dịch vụ đã dùng được.

## Ví dụ cổng đăng ký hoạt động

Cổng bị gián đoạn lúc 14:00. Nhóm dùng bản khôi phục có dữ liệu đến 13:40 và phục vụ trở lại lúc 15:10. Khoảng dữ liệu có thể phải làm lại là 20 phút. Thời gian gián đoạn là 70 phút. Hệ thống đạt cả mục tiêu RPO 30 phút và RTO 2 giờ trong lần diễn tập này.

## Thực hành

1. Sự cố giả định lúc 10:25, bản khôi phục tới 09:55, ứng dụng dùng được lúc 11:05. Tính hai khoảng thời gian.
2. Với mục tiêu RPO 20 phút và RTO 1 giờ, mục tiêu nào đạt ở câu 1?
3. Nêu một kiểm tra cần làm trước khi đánh dấu dịch vụ đã dùng được.

### Đáp án gợi ý

1. Khoảng mất dữ liệu là 30 phút. Thời gian gián đoạn là 40 phút.
2. Đạt RTO vì 40 phút dưới 1 giờ. Chưa đạt RPO vì 30 phút vượt 20 phút.
3. Ví dụ mở lại một hồ sơ mẫu, tạo bản ghi giả và kiểm tra có thể đọc lại sau khi lưu.

Xem [cheatsheet của bài](/cheatsheet/khoi-phuc-he-thong-theo-rpo-rto/).
