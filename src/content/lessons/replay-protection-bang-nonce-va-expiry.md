---
title: "Chống phát lại yêu cầu bằng nonce và thời hạn"
summary: "Gắn thông điệp đã ký với một mã dùng một lần, thời điểm và ngữ cảnh đích."
grades: [12]
topic: "Bảo vệ yêu cầu xác thực khỏi bị phát lại"
keywords: ["lớp 12", "replay attack", "nonce", "expiry", "chữ ký"]
---

## Mục tiêu

- Giải thích vì sao một thông điệp hợp lệ bị chặn lại vẫn có thể bị gửi lại.
- Dùng nonce và thời hạn để giới hạn việc dùng lại thông điệp.
- Gắn chữ ký với phương thức, đích và nội dung để tránh đổi ngữ cảnh.

## Thông điệp hợp lệ không có nghĩa mọi lần gửi đều mới

Kẻ quan sát có thể ghi lại một yêu cầu đã ký và gửi lại sau đó. Chữ ký vẫn hợp lệ vì nội dung chưa đổi. Để chống phát lại, máy chủ có thể yêu cầu nonce ngẫu nhiên cho mỗi yêu cầu, kèm thời hạn ngắn, rồi ghi nhận nonce đã dùng trong khoảng đó.

Chữ ký cần bao phủ các trường quan trọng như phương thức, đường dẫn, thân yêu cầu, máy chủ nhận và thời hạn; nếu không, chữ ký của yêu cầu này có thể bị dùng trong ngữ cảnh khác. Đồng hồ giữa máy có thể lệch nên cần giới hạn sai số hợp lý. Idempotency key giúp tránh lặp thao tác nghiệp vụ, nhưng không thay cho xác thực mới và chính sách chống phát lại.

## Ví dụ

Yêu cầu chuyển điểm có timestamp 10:05, nonce N42, người nhận lop-7 và chữ ký trên toàn bộ trường. Máy chủ kiểm chữ ký, xác nhận thời gian còn hiệu lực, kiểm tra N42 chưa từng dùng rồi đánh dấu nonce trước khi xử lý. Nếu N42 xuất hiện lần nữa, yêu cầu bị từ chối.

## Luyện tập

1. Một yêu cầu đã ký có thời hạn 10 phút nhưng không có nonce. Kẻ khác gửi lại trong thời hạn đó có thể gây gì?
2. Vì sao chữ ký nên bao phủ cả đường dẫn và thân yêu cầu?

## Đáp án gợi ý

1. Máy chủ có thể thực hiện lại cùng thao tác nếu không có kiểm tra chống phát lại.
2. Nếu không, kẻ khác có thể cố dùng chữ ký hợp lệ cho nội dung hoặc đích khác.

Xem [cheatsheet của bài](/cheatsheet/replay-protection-bang-nonce-va-expiry/).
