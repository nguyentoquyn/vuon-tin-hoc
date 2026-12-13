---
title: "Xử lý thông điệp phát lại khi hàng đợi thiếu ACK"
summary: "Giải thích giao ít nhất một lần và dùng mã sự kiện để nhận ra việc đã xử lý."
grades: [12]
topic: "Độ tin cậy của hàng đợi thông điệp"
keywords: ["lớp 12", "ACK", "phát lại", "giao ít nhất một lần", "mã sự kiện"]
---

## Mục tiêu

- Nêu một tình huống xử lý thành công nhưng hàng đợi chưa nhận xác nhận.
- Theo dõi mã sự kiện qua các lần giao cùng thông điệp.
- Mô tả cách ghi kết quả và dấu xử lý nhất quán.

## Giải thích

Trong mô hình giao ít nhất một lần, thông điệp có thể đến nhiều lần. Khi tác vụ đã lưu kết quả nhưng xác nhận (ACK) chưa đến hàng đợi, hệ thống có thể giao lại cùng thông điệp. Cùng một sự kiện cần một mã ổn định để bộ xử lý nhận ra lần lặp. [Tài liệu Amazon SQS về giao ít nhất một lần](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html).

Nếu kết quả và sổ sự kiện cùng nằm một cơ sở dữ liệu, có thể ghi chúng trong cùng giao dịch. Sau lần ghi thành công, gửi ACK. Lần giao lại đọc thấy mã đã hoàn tất và chỉ xác nhận. Với tác dụng phụ ở dịch vụ khác, cần thiết kế cơ chế nhận mã hoặc đảm bảo tương ứng giữa hai hệ thống.

## Ví dụ

Thông điệp `EV-104` yêu cầu tăng số bộ đã kiểm kê thêm một. Bộ xử lý ghi cả số đếm mới lẫn mã `EV-104`, nhưng mất kết nối trước khi ACK đến. Hàng đợi giao lại. Bộ xử lý đọc thấy `EV-104` đã hoàn tất, giữ số đếm và gửi ACK lần nữa.

## Luyện tập

1. Nếu chỉ nhớ mã `EV-104` trong RAM, điều gì có thể xảy ra sau khi chương trình khởi động lại?
2. Vì sao cần lưu trong cùng giao dịch khi kết quả và dấu hoàn tất ở cùng cơ sở dữ liệu?

## Đáp án gợi ý

1. RAM bị mất khi khởi động lại, nên lần phát lại có thể tăng số đếm thêm lần nữa.
2. Tránh có kết quả đã ghi mà thiếu dấu hoàn tất hoặc có dấu hoàn tất mà thao tác chính chưa được lưu.

Xem [cheatsheet của bài](/cheatsheet/hang-doi-phat-lai-khi-thieu-xac-nhan-ack/).
