---
title: "Tách miền quảng bá bằng VLAN"
summary: "Theo dõi khung Ethernet trong các nhóm mạng logic trên một hoặc nhiều bộ chuyển mạch."
grades: [10]
topic: "Phân đoạn mạng cục bộ"
keywords: ["lớp 10","VLAN","switch","miền quảng bá","cổng access","đường trunk"]
---

## Mục tiêu

- Đọc VLAN được gán cho các cổng nối thiết bị.
- Theo dõi khung quảng bá giữa hai switch có đường trunk.
- Biết khi nào cần thiết bị định tuyến giữa các VLAN.

## Nhóm mạng theo cổng

Trong mô hình này, mỗi cổng nối thiết bị đầu cuối thuộc một VLAN duy nhất. Một switch có thể nối máy của nhiều VLAN. Khung quảng bá được chuyển trong VLAN của cổng vào, trừ cổng đã nhận khung. Điều đó cho phép hai nhóm dùng cùng hạ tầng mà có miền quảng bá riêng.

Đường trunk giữa các switch có thể mang khung của nhiều VLAN. Thông tin nhận diện VLAN trên đường nối giúp switch nhận biết nhóm của khung. Khi hai VLAN cần trao đổi IP, phải có chức năng định tuyến giữa chúng và áp dụng quy định truy cập của mạng.

## Ví dụ mạng hai phòng học

Switch X nối A thuộc VLAN 10 và B thuộc VLAN 20. Switch Y nối C thuộc VLAN 10 và D thuộc VLAN 20. Đường trunk X–Y cho cả VLAN 10 lẫn 20 đi qua. Khi A phát khung quảng bá, X chuyển khung VLAN 10 qua trunk. Y gửi tới C. B và D thuộc miền quảng bá khác.

## Thực hành

1. B phát khung quảng bá. Trong A, C, D, máy nào nhận khung?
2. Sau khi người quản trị bỏ VLAN 10 khỏi danh sách cho phép trên trunk, khung quảng bá từ A còn tới C qua đường đó không?
3. Nếu A cần dùng dịch vụ ở D, mạng phải có chức năng nào?

### Đáp án gợi ý

1. D, vì D cùng VLAN 20 và trunk chuyển VLAN 20.
2. Không qua đường đó, vì trunk đã ngừng chuyển khung VLAN 10.
3. Cần định tuyến giữa VLAN 10 và 20 cùng quy định cho phép truy cập dịch vụ.

Xem [cheatsheet của bài](/cheatsheet/vlan-tach-mien-quang-ba/).
