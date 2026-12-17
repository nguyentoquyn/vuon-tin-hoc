---
title: "Tính tổng công suất cấp điện qua các cổng PoE"
summary: "Cộng công suất dự trù của các thiết bị dùng nguồn qua cáp mạng và kiểm tra giới hạn từng cổng."
grades: [9]
topic: "Kết nối và cấp nguồn qua Ethernet"
keywords: ["lớp 9", "PoE", "Ethernet", "công suất", "switch"]
---

## Mục tiêu

- Mô tả cáp Ethernet có thể mang dữ liệu và điện năng cho thiết bị tương thích.
- Tách giới hạn công suất từng cổng khỏi tổng ngân sách của bộ chuyển mạch.
- Tính công suất còn lại theo bảng số liệu của thiết bị.

## Giải thích

Power over Ethernet (PoE) cho phép một bộ chuyển mạch hoặc thiết bị cấp nguồn phù hợp truyền điện cùng dữ liệu qua cáp Ethernet. Điện có thể nuôi điểm truy cập Wi-Fi, điện thoại mạng hoặc cảm biến. Nguồn và thiết bị nhận phải tương thích.

Khi lập phương án, kiểm tra hai giới hạn. Công suất dự trù của mỗi thiết bị phải nằm trong giới hạn cổng tương ứng. Tổng số watt dự trù phải nằm trong ngân sách cấp nguồn đồng thời của bộ chuyển mạch. Bài này dùng các mức dự trù đã cho ở phía cấp nguồn, tính bằng watt.

## Ví dụ

Bộ chuyển mạch ở thư viện có ngân sách `48 W`, mỗi cổng dành tối đa `18 W`. Hai điểm truy cập dự trù `15 W` mỗi chiếc và một điện thoại dự trù `7 W`. Mỗi thiết bị đạt giới hạn cổng, tổng là `15 + 15 + 7 = 37 W`. Còn `11 W`, đủ thêm một cảm biến `9 W` nếu còn cổng.

## Luyện tập

1. Nếu thay điện thoại `7 W` bằng thiết bị `20 W`, giới hạn nào bị vượt?
2. Nếu tháo một điểm truy cập `15 W` khỏi cấu hình ban đầu, còn bao nhiêu watt trong ngân sách?

## Đáp án gợi ý

1. Riêng thiết bị `20 W` vượt trần `18 W` của cổng. Tổng mới `50 W` cũng vượt ngân sách `48 W`.
2. Tổng còn `15 + 7 = 22 W`, nên ngân sách còn `48 − 22 = 26 W`.

Xem [cheatsheet của bài](/cheatsheet/poe-tinh-ngan-sach-nguon/).
