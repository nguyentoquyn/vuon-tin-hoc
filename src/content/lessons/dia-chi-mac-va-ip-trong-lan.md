---
title: "Địa chỉ MAC và IP trong mạng nội bộ"
summary: "Theo dõi cách thiết bị tìm đúng máy trong mạng cục bộ trước khi gửi dữ liệu."
grades: [10]
topic: "Địa chỉ thiết bị và mạng nội bộ"
keywords: ["lớp 10", "MAC", "IP", "ARP", "LAN", "mạng nội bộ"]
---

## Sau bài này

- Phân biệt địa chỉ IP với địa chỉ MAC ở mức khái niệm.
- Mô tả vai trò của ARP trong mạng IPv4 cục bộ.
- Biết MAC không thay thế IP khi dữ liệu đi qua bộ định tuyến.

## Tên thiết bị ở hai tầng khác nhau

Địa chỉ **IP** giúp mạng định tuyến gói tin giữa các mạng. Trong mạng cục bộ Ethernet hoặc Wi‑Fi, địa chỉ **MAC** được dùng để giao khung dữ liệu tới giao diện mạng ở chặng hiện tại. Đây là hai loại địa chỉ phục vụ các công việc khác nhau.

Trong mạng IPv4, **ARP** giúp một thiết bị tìm địa chỉ MAC tương ứng với IP nội bộ mà nó muốn liên lạc. Thiết bị gửi thông điệp hỏi trong LAN; máy có IP đó có thể trả lời bằng địa chỉ MAC. Khi gói tin đi tới mạng khác, bộ định tuyến chuyển tiếp tới chặng kế tiếp; MAC của chặng kế tiếp thay đổi, còn địa chỉ IP đích thường tiếp tục chỉ máy cuối.

## Ví dụ

Máy A muốn gửi dữ liệu tới máy B cùng Wi‑Fi. A biết IP nội bộ của B nên tra ánh xạ ARP để tìm MAC của B rồi gửi khung dữ liệu trong LAN.

## Thực hành: cùng mạng hay mạng khác?

1. Máy A gửi dữ liệu tới một máy cùng mạng Wi‑Fi. Giao thức nào giúp tìm MAC từ IP trong mạng IPv4?
2. Khi gói đi qua bộ định tuyến để tới mạng khác, MAC ở mỗi chặng có giữ nguyên không?

### Đáp án gợi ý

1. ARP tìm ánh xạ IP–MAC trong mạng IPv4 cục bộ.
2. Không nhất thiết. Bộ định tuyến đóng gói lại ở mỗi chặng; MAC chặng kế tiếp có thể thay đổi.
