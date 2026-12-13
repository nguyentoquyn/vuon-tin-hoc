---
title: "IPv6 mở rộng không gian địa chỉ Internet"
summary: "Đọc dạng địa chỉ IPv6 và hiểu vì sao thiết bị thường cần hỗ trợ IPv4 lẫn IPv6 trong giai đoạn chuyển tiếp."
grades: [9]
topic: "IPv6 và khả năng kết nối Internet"
keywords: ["lớp 9","IPv6","IPv4","địa chỉ mạng","dual stack"]
---

## Mục tiêu

- Nêu lý do IPv6 được phát triển bên cạnh IPv4.
- Nhận ra cấu trúc nhóm hex của địa chỉ IPv6.
- Giải thích chế độ song song IPv4/IPv6 ở mức khái niệm.

## Giải thích

IPv4 dùng 32 bit nên số địa chỉ có giới hạn. **IPv6** dùng 128 bit, viết thành tám nhóm hệ 16, mỗi nhóm tối đa bốn chữ số hex và ngăn cách bằng dấu hai chấm. Có thể bỏ các số 0 ở đầu một nhóm; một dãy nhóm 0 liên tiếp có thể được rút gọn thành :: một lần trong địa chỉ.

Địa chỉ tài liệu 2001:0db8:0004:0000:0000:0000:0000:0018 có thể viết gọn là 2001:db8:4::18. IPv6 không phải chỉ là IPv4 viết dài hơn; thiết bị, bộ định tuyến và dịch vụ cần hỗ trợ giao thức này. Trong **dual stack**, thiết bị có thể dùng IPv4 hoặc IPv6 tùy cấu hình và điểm đích. Việc dịch qua lại không tự xảy ra trong mọi mạng.

## Ví dụ

Máy tính có cả địa chỉ IPv4 và IPv6 có thể kết nối tới một dịch vụ hỗ trợ cả hai. Nếu mạng chỉ cung cấp IPv4, việc có địa chỉ IPv6 ở nơi khác không tự tạo đường kết nối IPv6 cho máy đó.

## Luyện tập

1. IPv6 có bao nhiêu bit?
2. Rút gọn 2001:0db8:0000:0000:0000:0000:0000:00a5.
3. Dual stack có nghĩa là gì?

## Đáp án gợi ý

1. 128 bit.
2. 2001:db8::a5.
3. Thiết bị hoặc mạng hỗ trợ cả IPv4 và IPv6, dùng giao thức phù hợp với kết nối.

