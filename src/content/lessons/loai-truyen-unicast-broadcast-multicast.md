---
title: "Gửi dữ liệu tới một máy, cả LAN hoặc một nhóm"
summary: "Phân biệt unicast, broadcast và multicast qua tập máy đích."
grades: [9]
topic: "Mạng máy tính và web"
keywords: ["lớp 9","unicast","broadcast","multicast","mạng LAN","máy đích"]
---

## Mục tiêu

- Phân biệt ba kiểu gửi theo tập máy đích.
- Xác định máy nhận trên sơ đồ mạng nội bộ.
- Giải thích việc dùng chung một bản dữ liệu trên phần đường chung.

## Tập máy đích

**Unicast** hướng đến một đích cụ thể, như máy tính gửi lệnh in tới máy in. **Broadcast** ở Ethernet gửi khung tới các thiết bị trong cùng miền quảng bá. Máy nhận có thể bỏ qua thông điệp nếu nội dung không liên quan.

Với **multicast**, bên gửi dùng một địa chỉ nhóm. Các thiết bị quan tâm tham gia nhóm để nhận dữ liệu ở tầng mạng. Mạng có hỗ trợ multicast có thể chuyển tiếp một bản trên phần đường dùng chung rồi mới nhân bản ở chỗ tách nhánh.

## Ví dụ trong phòng thực hành

Các máy A, B, C, D ở cùng miền quảng bá. B và D tham gia nhóm G. A gửi ba lượt.

| Lượt | Kiểu gửi | Máy đích ngoài A |
| --- | --- | --- |
| 1 | Unicast tới B | B |
| 2 | Broadcast | B, C, D |
| 3 | Multicast tới G | B, D |

Bảng mô tả đích của thông điệp. Việc khung đi qua cổng nào còn phụ thuộc thiết bị và cấu hình mạng.

## Thực hành

1. Sau khi C tham gia G và B rời G, A gửi tiếp tới G. Máy nào là đích?
2. E ở LAN khác sau bộ định tuyến. Khung broadcast Ethernet từ A có được chuyển nguyên sang LAN của E không?
3. Ba máy cùng xem một luồng. Mạng hỗ trợ multicast có thể tiết kiệm gì trên phần đường dùng chung?

### Đáp án gợi ý

1. C và D là hai thành viên hiện tại ngoài A.
2. E ở ngoài miền quảng bá của A, nên bộ định tuyến không chuyển nguyên khung Ethernet broadcast sang LAN của E.
3. Có thể dùng một bản trên đoạn chung rồi tách tại các nhánh cần. Ba luồng unicast gửi ba bản riêng.

Xem [cheatsheet của bài](/cheatsheet/loai-truyen-unicast-broadcast-multicast/).
