---
title: Giao thức mạng và mô hình TCP/IP
summary: Mô tả cách giao thức phối hợp theo lớp để dữ liệu đi từ ứng dụng qua mạng.
grades:
  - 12
topic: "Tin học 12: mạng máy tính và Internet"
keywords:
  - lớp 12
  - TCP/IP
  - giao thức
  - IP
  - mạng
---

## Sau bài này

- Giải thích giao thức là quy ước giúp các thiết bị trao đổi.
- Mô tả vai trò khái quát của DNS, TCP, UDP và IP.
- Theo dõi dữ liệu đi qua một số lớp TCP/IP.

## Ý tưởng cốt lõi

Giao thức quy định cách định dạng, gửi, nhận và xử lí thông điệp. Mô hình TCP/IP nhóm chức năng theo lớp: ứng dụng tạo thông điệp; tầng giao vận dùng TCP hoặc UDP; tầng Internet dùng IP để chuyển gói; tầng liên kết truyền trên môi trường cục bộ. DNS giúp tìm địa chỉ từ tên miền, không phải là dịch vụ vận chuyển toàn bộ trang.

## Ví dụ có hướng giải

Khi mở một trang, ứng dụng dùng tên miền; DNS có thể phân giải tên; kết nối TCP hoặc cơ chế giao vận phù hợp được thiết lập; IP đưa gói qua các mạng; liên kết cục bộ gửi từng chặng. HTTPS bổ sung bảo vệ giao tiếp web bằng TLS.

Dùng thẻ giấy: “yêu cầu trang”, “TCP/UDP”, “IP”, “Wi‑Fi/Ethernet”; bọc thẻ ứng dụng vào thông tin vận chuyển, thêm địa chỉ IP, rồi thêm thông tin liên kết. Ở máy nhận, lần lượt tháo lớp để ứng dụng đọc thông điệp.

## Thử áp dụng

Trong hành trình mở `example.edu`, vai trò nào tương ứng phân giải tên, giao vận đáng tin cậy theo luồng, và chuyển gói giữa các mạng?

### Gợi ý đáp án

DNS phân giải tên; TCP cung cấp luồng truyền tin có kiểm soát; IP hỗ trợ địa chỉ và chuyển gói giữa các mạng. Từng ứng dụng có thể dùng cơ chế khác; đây là mô tả nhập môn.

## Tự rà soát

- Có thể phân biệt DNS, TCP/UDP và IP bằng chức năng, không chỉ bằng tên.
- Không xem địa chỉ IP hoặc tên miền thu được là bằng chứng đủ về danh tính cá nhân.
