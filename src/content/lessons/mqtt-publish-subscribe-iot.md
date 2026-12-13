---
title: "MQTT chuyển dữ liệu IoT theo mô hình xuất bản–đăng ký"
summary: "Mô tả broker, topic, publisher và subscriber trong một hệ thống cảm biến gửi dữ liệu nhẹ qua mạng."
grades: [9]
topic: "Giao thức MQTT trong Internet vạn vật"
keywords: ["lớp 9","MQTT","IoT","publish subscribe","broker","topic"]
---

## Mục tiêu

- Phân biệt publisher, subscriber, broker và topic.
- Theo dõi dữ liệu cảm biến qua mô hình xuất bản–đăng ký.
- Chọn tên topic rõ ràng và tránh gửi dữ liệu riêng tư không cần thiết.

## Giải thích

MQTT là một giao thức nhắn tin thường dùng khi thiết bị gửi các thông điệp nhỏ qua mạng. **Publisher** gửi thông điệp lên một **topic**. **Broker** nhận thông điệp và chuyển tới các **subscriber** đã đăng ký topic phù hợp. Thiết bị gửi và thiết bị nhận không cần biết địa chỉ của nhau.

Topic thường có các cấp ngăn bởi dấu /, ví dụ phong-thuc-hanh/nhiet-do. Có thể có mức đảm bảo giao nhận khác nhau; mức bảo đảm cao hơn thường tốn thêm trao đổi. Nếu thiết bị mất mạng, dữ liệu thời gian thực có thể bị trễ hoặc thiếu, trừ khi hệ thống có quy tắc lưu và gửi lại phù hợp. Không dùng MQTT không bảo vệ để gửi bí mật hoặc điều khiển thiết bị nguy hiểm.

## Ví dụ

~~~text
Cảm biến: publisher → topic "lab/nhiet-do" → broker
Bảng theo dõi: subscriber ← broker
Cảnh báo: subscriber ← broker
~~~

Hai subscriber có thể nhận cùng phép đo mà cảm biến chỉ gửi một lần. Chủ đề nên đặt tên đủ rõ, chẳng hạn lab/nhiet-do, và payload có đơn vị như 27.4 C.

## Luyện tập

1. Thành phần nào chuyển tiếp thông điệp giữa publisher và subscriber?
2. Hai ứng dụng cùng đăng ký một topic có thể nhận gì?
3. Nêu một thông tin không nên đưa vào topic công khai.

## Đáp án gợi ý

1. Broker.
2. Cả hai có thể nhận các thông điệp được xuất bản trên topic đó.
3. Mật khẩu, thông tin nhận dạng cá nhân hoặc dữ liệu vị trí không cần thiết.

