---
title: "Điều phối gói tin bằng các hàng đợi luân phiên"
summary: "Theo dấu lịch gửi round-robin và so lượng byte khi mỗi luồng có kích thước gói khác nhau."
grades: [11]
topic: "Điều phối gói tin theo hàng đợi"
keywords: ["lớp 11", "round-robin", "hàng đợi", "gói tin", "công bằng"]
---

## Mục tiêu

- Mô phỏng thứ tự lấy gói từ các hàng đợi không rỗng.
- Phân biệt chia đều số lượt với chia đều số byte.
- Giải thích tác động của việc bỏ qua hàng đợi đã rỗng.

## Giải thích

Một đường ra có thể có nhiều hàng đợi, mỗi hàng đợi chứa gói của một luồng. Với **round-robin** theo gói, bộ điều phối đi lần lượt qua các hàng đợi và gửi một gói ở mỗi hàng đợi còn dữ liệu. Nó bỏ qua hàng rỗng rồi tiếp tục lượt.

Các luồng đang chờ nhận cơ hội theo vòng. Tuy nhiên, số byte gửi qua trong hai lượt có thể khác nếu kích thước gói khác nhau. Để xấp xỉ chia công suất theo byte, bộ điều phối phải theo dõi cả kích thước gói hoặc lượng byte đã cấp cho mỗi luồng.

## Ví dụ

Hàng A có ba gói, mỗi gói `100 B`. Hàng B có hai gói, mỗi gói `900 B`. Cả hai đã sẵn sàng và vòng bắt đầu ở A. Thứ tự gửi là `A1, B1, A2, B2, A3`. Trong hai vòng đầu, A và B gửi hai gói mỗi bên. A truyền `200 B`, B truyền `1 800 B`.

## Luyện tập

1. Nếu hàng C không có gói khi đến lượt, điều phối viên làm gì?
2. Hai luồng luôn gửi gói `400 B` và không bao giờ rỗng. Sau ba vòng đầy đủ, mỗi luồng đã gửi bao nhiêu byte?

## Đáp án gợi ý

1. Bỏ qua C và chuyển ngay sang hàng kế tiếp theo vòng.
2. Mỗi luồng được ba lượt, tương đương `3 × 400 = 1 200 B`.

Xem [cheatsheet của bài](/cheatsheet/mang-chia-luot-gui-bang-round-robin/).
