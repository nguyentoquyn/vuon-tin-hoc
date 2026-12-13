---
title: "Bộ nhớ đệm DNS và thời hạn TTL"
summary: "Theo dõi cách máy tính tạm ghi nhớ kết quả phân giải tên miền."
grades: [9]
topic: "DNS và cách lưu kết quả truy vấn"
keywords: ["lớp 9", "DNS", "cache", "TTL"]
---

## Sau bài này

- Mô tả bộ nhớ đệm DNS lưu kết quả tên miền trong một khoảng thời gian.
- Giải thích TTL là thời hạn cache được xem là còn hiệu lực.
- Nhận ra thay đổi DNS có thể chưa xuất hiện ngay trên mọi thiết bị.

## Không cần hỏi lại mỗi lần

Khi máy cần tìm địa chỉ của tên miền, DNS trả lời bằng một bản ghi. Thiết bị hoặc máy chủ phân giải có thể cache kết quả để lần sau dùng nhanh hơn. TTL (Time To Live) cho biết khoảng thời gian một bản ghi có thể được giữ trong cache trước khi cần hỏi lại.

Nếu quản trị viên đổi địa chỉ máy chủ, một số thiết bị vẫn có thể dùng kết quả cũ đến khi TTL hết hạn hoặc cache được làm mới. Thời gian thực tế còn tùy bộ nhớ đệm trên thiết bị, trình duyệt, router và nhà cung cấp DNS.

## Ví dụ

Một tên miền đổi từ máy chủ A sang B. Thiết bị vừa lưu kết quả A có thể tiếp tục truy cập A trong thời gian ngắn, trong khi thiết bị khác đã nhận B.

## Tự luyện

TTL của một bản ghi là 10 phút. Sau 3 phút, thiết bị có thể vẫn dùng kết quả đã cache không?

### Đáp án gợi ý

Có, nếu bản ghi vẫn còn hiệu lực trong cache; TTL chưa hết.
