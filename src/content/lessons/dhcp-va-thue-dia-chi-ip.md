---
title: "DHCP cấp địa chỉ mạng theo thời hạn"
summary: "Theo dõi cách DHCP tự cấp cấu hình IP cho thiết bị và vì sao một địa chỉ có thể được tái sử dụng."
grades: [9]
topic: "DHCP và cấu hình mạng tự động"
keywords: ["lớp 9","DHCP","địa chỉ IP","thuê địa chỉ","mạng nội bộ"]
---

## Mục tiêu

- Nêu các thông tin mạng DHCP có thể cấp cho thiết bị.
- Mô tả vòng đời một địa chỉ thuê có thời hạn.
- Phân biệt cấp tự động với việc đặt địa chỉ cố định.

## Giải thích

Khi tham gia một mạng, thiết bị cần địa chỉ IP và thường cần biết mặt nạ mạng, cổng mặc định và máy chủ DNS. **DHCP** cho phép thiết bị hỏi máy chủ trong mạng để nhận các cấu hình này thay vì nhập từng giá trị thủ công.

Một cách nhớ quy trình đơn giản là **DORA**: Discover (tìm máy chủ), Offer (máy chủ đề nghị cấu hình), Request (thiết bị xin dùng), Acknowledge (máy chủ xác nhận). Địa chỉ thường được cấp theo **thời hạn thuê**. Thiết bị có thể xin gia hạn; khi không còn sử dụng, địa chỉ có thể trở lại nhóm cấp phát. Một số thiết bị cần địa chỉ ổn định có thể dùng đặt trước theo địa chỉ phần cứng hoặc cấu hình tĩnh do người quản trị quản lý.

## Ví dụ

Trong phòng thực hành có 20 máy dùng chung một nhóm địa chỉ. Khi một máy rời mạng, thời hạn thuê hết và địa chỉ có thể được cấp cho thiết bị khác. Máy chủ in có thể cần cấu hình ổn định hơn để mọi người tìm được, nhưng việc đặt địa chỉ cần theo kế hoạch mạng để tránh trùng.

## Luyện tập

1. DHCP có thể cung cấp những thông tin nào ngoài địa chỉ IP?
2. Vì sao địa chỉ thuê có thời hạn?
3. Điều gì có thể xảy ra nếu hai máy tự đặt cùng một IP?

## Đáp án gợi ý

1. Mặt nạ mạng, cổng mặc định và máy chủ DNS là các ví dụ.
2. Để thu hồi địa chỉ của thiết bị đã rời mạng và cấp lại cho thiết bị khác.
3. Xung đột địa chỉ có thể khiến kết nối của một hoặc cả hai máy chập chờn.

