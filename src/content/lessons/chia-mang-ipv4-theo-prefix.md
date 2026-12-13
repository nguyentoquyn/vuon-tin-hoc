---
title: "Chia mạng IPv4 bằng tiền tố CIDR"
summary: "Đọc độ dài tiền tố để tìm địa chỉ mạng, địa chỉ quảng bá và khoảng máy dùng được."
grades: [9]
topic: "Phân mạng IPv4 và tiền tố CIDR"
keywords: ["lớp 9","IPv4","subnet","CIDR","mặt nạ mạng"]
---

## Mục tiêu

- Đọc ký hiệu CIDR như /26 để biết số bit dành cho phần mạng.
- Tính số địa chỉ trong một mạng nhỏ.
- Xác định địa chỉ mạng, địa chỉ quảng bá và khoảng địa chỉ máy dùng được.

## Giải thích

Địa chỉ IPv4 có 32 bit. Ký hiệu /p cho biết p bit đầu là phần mạng; các bit còn lại dùng cho địa chỉ trong mạng. Với /26, còn 6 bit phần máy, nên có 2^6 = 64 địa chỉ. Trong mạng IPv4 thông thường, địa chỉ có toàn bit máy bằng 0 là địa chỉ mạng, còn toàn bit máy bằng 1 là địa chỉ quảng bá. Hai địa chỉ đó thường không cấp cho máy cá nhân.

Kích thước các khối là lũy thừa của 2. Để giải bài cơ bản, tìm bội gần nhất của kích thước khối không vượt địa chỉ cuối cùng. Ví dụ dưới đây dùng dải tài liệu 192.0.2.0/24; mạng thực tế có thể có quy tắc đặc biệt, nên không tự đổi cấu hình mạng đang dùng.

## Ví dụ

Xét 192.0.2.70/26. Khối có 64 địa chỉ, bắt đầu ở bội 64 gần nhất trong octet cuối: mạng 192.0.2.64, quảng bá 192.0.2.127, máy dùng được từ .65 đến .126.

## Luyện tập

1. Với 198.51.100.35/27, kích thước khối là bao nhiêu?
2. Mạng, quảng bá và khoảng máy dùng được là gì?
3. Vì sao không nên cấp địa chỉ quảng bá cho một máy?

## Đáp án gợi ý

1. /27 còn 5 bit máy, nên 2^5 = 32 địa chỉ.
2. Khối chứa .35 là .32–.63: mạng .32, quảng bá .63, máy dùng được .33–.62.
3. Địa chỉ đó dành cho thông điệp gửi tới toàn mạng trong cách đánh địa chỉ IPv4 thông thường.

