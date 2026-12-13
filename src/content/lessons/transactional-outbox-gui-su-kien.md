---
title: "Transactional outbox gửi sự kiện sau khi ghi dữ liệu"
summary: "Ghi thay đổi nghiệp vụ và thông điệp chờ gửi trong cùng giao dịch cơ sở dữ liệu."
grades: [12]
topic: "Gửi thông điệp nhất quán với giao dịch"
keywords: ["lớp 12", "transactional outbox", "message broker", "transaction", "idempotent"]
---

## Mục tiêu

- Mô tả lỗi có thể xảy ra khi cập nhật cơ sở dữ liệu và gửi thông điệp riêng rẽ.
- Ghi bản ghi nghiệp vụ cùng sự kiện outbox trong một giao dịch.
- Giải thích vì sao bên nhận vẫn cần xử lý thông điệp lặp an toàn.

## Một giao dịch, một hàng chờ gửi

Nếu ứng dụng cập nhật đơn hàng thành công nhưng mất mạng trước khi gửi sự kiện tới message broker, các dịch vụ khác không biết đơn đã tạo. Nếu gửi thông điệp trước rồi cập nhật cơ sở dữ liệu thất bại, hệ thống lại thông báo về một đơn không tồn tại.

Transactional outbox ghi thay đổi nghiệp vụ và một hàng sự kiện chờ gửi vào cùng giao dịch cơ sở dữ liệu. Một tiến trình riêng đọc hàng outbox, gửi thông điệp và đánh dấu đã gửi. Nếu tiến trình dừng sau khi gửi nhưng trước khi đánh dấu, nó có thể gửi lại; vì thế sự kiện cần mã duy nhất và bên nhận nên xử lý lặp an toàn. Pattern này không tự tạo bảo đảm đúng một lần xuyên mọi hệ thống.

## Ví dụ

Khi tạo đơn 42, ứng dụng ghi hàng Orders và hàng Outbox có mã event E42 trong cùng transaction. Relay gửi E42 tới broker rồi đánh dấu trạng thái. Nếu relay khởi động lại và gửi E42 lần nữa, dịch vụ kho dùng mã E42 để tránh trừ hàng hai lần.

## Luyện tập

1. Vì sao không nên chỉ gửi thông điệp sau khi commit mà không lưu danh sách cần gửi?
2. Relay gửi E42 nhưng dừng trước khi đánh dấu. Khi chạy lại, bên nhận nên dùng điều gì để tránh áp dụng hai lần?

## Đáp án gợi ý

1. Nếu tiến trình dừng giữa commit và gửi, thông điệp sẽ bị mất và không có hàng đợi bền vững để gửi lại.
2. Dùng mã sự kiện ổn định như E42 để nhận diện và bỏ qua lần áp dụng trùng.

Xem [cheatsheet của bài](/cheatsheet/transactional-outbox-gui-su-kien/).
