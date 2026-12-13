---
title: "Đọc địa chỉ loopback khi xem bản chạy thử"
summary: "Phân biệt một dịch vụ chỉ nghe trên máy đang dùng với dịch vụ có thể mở từ máy khác."
grades: [9]
topic: "Địa chỉ mạng và dịch vụ cục bộ"
keywords: ["lớp 9", "loopback", "localhost", "127.0.0.1", "::1"]
---

## Mục tiêu

- Giải thích loopback đưa kết nối về chính máy gửi.
- Đọc được địa chỉ và cổng của một dịch vụ thử nghiệm.
- Lý giải vì sao cùng một URL localhost có phạm vi khác nhau trên hai thiết bị.

## Giải thích

Hệ điều hành có giao diện **loopback** để các chương trình trên cùng thiết bị trao đổi qua công cụ mạng. Địa chỉ thường dùng là `127.0.0.1` với IPv4 và `::1` với IPv6. Tên `localhost` được dành cho địa chỉ cục bộ của máy đang truy cập.

Một dịch vụ có thể được cấu hình chỉ nghe kết nối ở địa chỉ loopback. Trong `http://127.0.0.1:8123/`, `127.0.0.1` xác định địa chỉ, còn `8123` xác định cổng mà chương trình nơi đó lắng nghe. Phạm vi này hữu ích khi đang xem bản nháp trên chính máy dùng để soạn.

## Ví dụ

Máy A mở chương trình xem mẫu sơ đồ ở `http://127.0.0.1:8123/`. Trình duyệt trên A tìm dịch vụ của A, kể cả khi cáp mạng đã rút. Khi máy B mở chính URL đó, B tìm cổng `8123` trên B. Nội dung mà máy A đang chạy chỉ xuất hiện ở A trong cấu hình đang xét.

## Luyện tập

1. Nếu B cũng chạy một dịch vụ riêng ở `127.0.0.1:8123`, B nhận nội dung từ đâu?
2. Đọc cổng và địa chỉ trong URL IPv6 `http://[::1]:9001/`.

## Đáp án gợi ý

1. B nhận phản hồi từ dịch vụ đang chạy trên B.
2. Địa chỉ là `::1` và cổng là `9001`. Cặp ngoặc vuông tách địa chỉ IPv6 khỏi dấu phân cách cổng.

Xem [cheatsheet của bài](/cheatsheet/dia-chi-loopback-va-may-cuc-bo/).
