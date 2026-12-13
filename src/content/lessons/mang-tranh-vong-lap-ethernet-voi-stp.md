---
title: "Giữ liên kết Ethernet dự phòng bằng Spanning Tree"
summary: "Theo dấu một khung quảng bá trên sơ đồ có vòng và xác định liên kết cần tạm ngừng chuyển tiếp."
grades: [10]
topic: "Dự phòng trong mạng chuyển mạch"
keywords: ["lớp 10", "STP", "Ethernet", "vòng lặp", "khung quảng bá"]
---

## Mục tiêu

- Giải thích vì sao một vòng Ethernet có thể tạo nhiều bản sao của khung quảng bá.
- Đọc sơ đồ các liên kết đang chuyển tiếp và liên kết dự phòng.
- Mô tả việc tính lại đường chuyển tiếp khi một liên kết bị hỏng.

## Giải thích

Khi nhận một khung quảng bá, switch chuyển bản sao qua các cổng đang chuyển tiếp trong cùng miền quảng bá, trừ cổng nhận. Trên sơ đồ hình vòng, bản sao có thể quay lại qua đường khác và lại được chuyển tiếp. Nhiều bản sao chiếm tài nguyên của các đường truyền và switch.

Spanning Tree Protocol (STP) cho các switch trao đổi thông tin để chọn cấu trúc chuyển tiếp không có vòng. Một số cổng vẫn kết nối vật lý nhưng ở trạng thái không chuyển tiếp dữ liệu người dùng. Nếu đường đang dùng hỏng, các switch có thể tính lại cấu trúc và đưa một đường dự phòng vào hoạt động. [Tổng quan Spanning Tree của Cisco](https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/stp/stp-configuration-guide/m-stp.html).

## Ví dụ

Ba switch A, B và C nối theo tam giác `A—B—C—A`. Giả sử STP đang cho `A—B` và `B—C` chuyển tiếp, còn đầu C của `C—A` giữ trạng thái dự phòng. Khung quảng bá từ một máy nối A tới B rồi C. C không chuyển tiếp khung ấy qua cổng dự phòng. Ba switch vẫn có đường liên lạc với nhau qua hai liên kết đang hoạt động.

## Luyện tập

1. Khi `B—C` đứt, liên kết nào có thể được đưa vào cấu trúc chuyển tiếp mới để kết nối C?
2. Trong hình vuông `A—B—C—D—A`, giữ lại những cạnh nào để tất cả switch còn liên lạc được mà không có vòng? Nêu một phương án.

## Đáp án gợi ý

1. Liên kết `A—C` có thể được dùng để nối C nếu kết nối đó vẫn hoạt động.
2. Có thể giữ `A—B`, `B—C`, `C—D` và để `D—A` làm dự phòng. Ba cạnh đang dùng tạo thành một đường nối cả bốn đỉnh.

Xem [cheatsheet của bài](/cheatsheet/mang-tranh-vong-lap-ethernet-voi-stp/).
